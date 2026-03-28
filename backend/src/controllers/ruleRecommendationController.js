import { StudentProfile } from '../models/StudentProfile.js';
import { University } from '../models/University.js';
import { DegreeProgram } from '../models/DegreeProgram.js';
import { CareerPath } from '../models/CareerPath.js';
import { RuleCertification } from '../models/RuleCertification.js';

// -----------------------------------------------------------------------------
// HELPER: normalise a string for comparison (lowercase + trim)
// -----------------------------------------------------------------------------
const norm = (str) => (str || '').toLowerCase().trim();

// -----------------------------------------------------------------------------
// GET /api/v1/rule-recommendations/universities
//
// LOGIC:
//   1. Fetch the logged-in student profile from MongoDB.
//   2. Find all DegreePrograms where:
//        - student stream is listed in relatedStreams
//        - student Z-score >= minimumZScore
//        - student has at least one requiredSubject (or program has no restriction)
//   3. Find Universities that offer at least one of those programs.
//   4. Build a flat list: one entry per (university + program) pair.
//   5. Sort: preferred district first ? Government before Private.
// -----------------------------------------------------------------------------
export const getUniversityRecommendations = async (req, res) => {
  try {
    // -- Step 1: Load student profile --------------------------------------
    const profile = await StudentProfile.findOne({ userId: req.user.userId });
    if (!profile) {
      return res.status(400).json({
        success: false,
        error: 'Please complete your student profile first to get recommendations.',
      });
    }

    const { academicStream: rawStream, zScore, subjects = [], preferredDistrict } = profile;

    // Map legacy stream names stored in student profiles to the values used in
    // DegreeProgram.relatedStreams (same mapping used by career recommendations)
    const STREAM_MAP = { Science: 'Physical Science', Technology: 'ICT' };
    const academicStream = STREAM_MAP[rawStream] || rawStream;

    // -- Step 2: Find matching degree programs -----------------------------
    // A program matches if:
    //   (a) the student stream is in program.relatedStreams, AND
    //   (b) student Z-score >= program.minimumZScore
    const allPrograms = await DegreeProgram.find({
      relatedStreams: academicStream,
      minimumZScore: { $lte: zScore },
    });

    // Subject alias map: "Mathematics" stored in profile = "Combined Maths" in
    // DegreeProgram.requiredSubjects (Sri Lankan A/L Physical Science stream).
    // Normalise both sides to a canonical token for comparison.
    const SUBJECT_ALIASES = {
      'mathematics': 'combined maths',
      'combined mathematics': 'combined maths',
      'maths': 'combined maths',
      'ict': 'ict',
      'information technology': 'ict',
      'it': 'ict',
    };
    const normaliseSubject = (s) => {
      const l = norm(s);
      return SUBJECT_ALIASES[l] || l;
    };
    const studentSubjectsNorm = subjects.map(normaliseSubject);

    const matchingPrograms = allPrograms.filter((program) => {
      if (!program.requiredSubjects || program.requiredSubjects.length === 0) {
        return true; // no subject restriction — qualifies automatically
      }
      return program.requiredSubjects.some((req) =>
        studentSubjectsNorm.includes(normaliseSubject(req))
      );
    });

    if (matchingPrograms.length === 0) {
      return res.status(200).json({
        success: true,
        count: 0,
        studentStream: academicStream,
        studentZScore: zScore,
        data: [],
        message: 'No programs match your current Z-score and stream. Try updating your profile.',
      });
    }

    // -- Step 3: Find universities offering these programs -----------------
    const matchingProgramNames = matchingPrograms.map((p) => p.programName);

    const universities = await University.find({
      availablePrograms: { $in: matchingProgramNames },
    });

    // -- Step 4: Group matching programs under each university -------------
    const preferredDistrictLower = norm(preferredDistrict);
    const uniMap = new Map();

    universities.forEach((uni) => {
      const uniName = uni.name || uni.universityName;

      const offeredAndMatching = (uni.availablePrograms || []).filter((p) =>
        matchingProgramNames.includes(p)
      );
      if (offeredAndMatching.length === 0) return;

      const districtMatch = norm(uni.district) === preferredDistrictLower ? 3 : 0;
      const typeScore = uni.type === 'Government' ? 1 : 0;

      const programs = offeredAndMatching.map((programName) => {
        const pd = matchingPrograms.find((p) => p.programName === programName);
        return {
          name: programName,
          fullTitle: pd?.fullTitle || programName,
          duration: pd?.duration || 4,
          description: pd?.description || '',
          skills: pd?.skills || [],
          minimumZScore: pd?.minimumZScore ?? zScore,
          requiredSubjects: pd?.requiredSubjects || [],
          relatedCareers: pd?.relatedCareers || [],
        };
      });

      uniMap.set(uniName, {
        universityName: uniName,
        type: uni.type,
        district: uni.district,
        preferredDistrict: districtMatch > 0,
        score: districtMatch + typeScore,
        programs,
      });
    });

    // -- Step 5: Sort by score (preferred district + gov first) ------------
    const recommendations = [...uniMap.values()].sort((a, b) => b.score - a.score);

    return res.status(200).json({
      success: true,
      count: recommendations.length,
      studentStream: academicStream,
      studentZScore: zScore,
      preferredDistrict,
      data: recommendations,
    });
  } catch (error) {
    console.error('University recommendation error:', error);
    return res.status(500).json({ success: false, error: error.message });
  }
};

// -----------------------------------------------------------------------------
// GET /api/v1/rule-recommendations/careers
//
// LOGIC:
//   1. Fetch the logged-in student profile from MongoDB.
//   2. Build a "student skill set" from skills + interests + languages.
//   3. Find all CareerPaths where student stream is listed.
//   4. Score each career: matchedSkills / totalRequiredSkills × 100.
//   5. Sort by score descending, return top results.
// -----------------------------------------------------------------------------
export const getCareerRecommendations = async (req, res) => {
  try {
    // -- Step 1: Load student profile --------------------------------------
    const profile = await StudentProfile.findOne({ userId: req.user.userId });
    if (!profile) {
      return res.status(400).json({
        success: false,
        error: 'Please complete your student profile first to get recommendations.',
      });
    }

    const { academicStream: rawStream2, skills = [], interests = [], languages = [] } = profile;

    // Map legacy stream names to current values
    const STREAM_MAP2 = { Science: 'Physical Science', Technology: 'ICT' };
    const academicStream = STREAM_MAP2[rawStream2] || rawStream2;

    // -- Step 2: Build student skill set -----------------------------------
    // Combine skills, interests, and programming languages into one normalised set.
    // This gives the matching algorithm more data points.
    const studentSkillSet = [
      ...skills,
      ...interests,
      ...languages,
    ].map(norm);

    // -- Step 3: Find careers that match the student stream -----------------
    const matchingCareers = await CareerPath.find({
      relatedStreams: academicStream,
    });

    if (matchingCareers.length === 0) {
      return res.status(200).json({
        success: true,
        count: 0,
        studentStream: academicStream,
        data: [],
        message: 'No career paths found for your stream yet.',
      });
    }

    // -- Step 4: Score each career by skill overlap -------------------------
    const scoredCareers = matchingCareers.map((career) => {
      const requiredNorm = (career.requiredSkills || []).map(norm);
      const totalRequired = requiredNorm.length;

      // Find which required skills the student already has
      const matchedSkills = (career.requiredSkills || []).filter((s) =>
        studentSkillSet.includes(norm(s))
      );

      // Score = percentage of required skills the student has (0–100)
      // If no skills defined for career, give a base score of 40
      const score =
        totalRequired > 0
          ? Math.round((matchedSkills.length / totalRequired) * 100)
          : 40;

      return {
        careerName: career.careerName,
        description: career.description,
        requiredSkills: career.requiredSkills,
        relatedDegrees: career.relatedDegrees,
        matchedSkills,             // skills the student already has
        matchScore: score,         // 0–100 percentage
      };
    });

    // -- Step 5: Sort by score descending ----------------------------------
    scoredCareers.sort((a, b) => b.matchScore - a.matchScore);

    return res.status(200).json({
      success: true,
      count: scoredCareers.length,
      studentStream: academicStream,
      data: scoredCareers,
    });
  } catch (error) {
    console.error('Career recommendation error:', error);
    return res.status(500).json({ success: false, error: error.message });
  }
};

// -----------------------------------------------------------------------------
// GET /api/v1/rule-recommendations/certifications
//
// SCORING SIGNALS (independent - any non-zero signal surfaces the cert):
//   [A] Skill-gap signal   (0-40 pts): % of the student's missing skills this cert teaches
//   [B] Career path signal (0-20 pts): cert is tagged to a career in the student's stream
//   [C] Career-interest    (0-15 pts): cert category matches careerInterest field
//   [D] Career-ambitions   (0-25 pts): cert matches keywords from free-text careerAmbitions
//                                       (relatedCareers +15, category +10, courseTitle +5)
//   Total capped at 100.  Cert is shown if ANY signal > 0.
// -----------------------------------------------------------------------------
export const getCertificationRecommendations = async (req, res) => {
  try {
    // -- Step 1: Load student profile --------------------------------------
    const profile = await StudentProfile.findOne({ userId: req.user.userId });
    if (!profile) {
      return res.status(400).json({
        success: false,
        error: 'Please complete your student profile first to get recommendations.',
      });
    }

    const {
      academicStream: rawStream,
      skills = [],
      interests = [],
      languages = [],
      careerInterest = '',
      careerAmbitions = '',
    } = profile;

    // Map legacy stream names to current values so career paths are found
    const STREAM_MAP = { Science: 'Physical Science', Technology: 'ICT' };
    const academicStream = STREAM_MAP[rawStream] || rawStream;

    // -- Step 2: Build current student skill set ---------------------------
    const studentSkillSet = [...skills, ...interests, ...languages].map(norm);

    // -- Step 3: Parse career ambitions into searchable keywords -----------
    // careerAmbitions is a free-text field (e.g. "I want to become a data scientist").
    // We tokenise it and combine it with careerInterest for intent-based matching.
    const STOP_WORDS = new Set([
      'the','and','for','with','that','this','want','like','have','will',
      'become','work','into','from','get','can','are','not','been','was',
      'but','they','you','she','him','his','her','its','our','who','what',
    ]);
    const tokenise = (text) =>
      (text || '')
        .toLowerCase()
        .replace(/[^\w\s]/g, ' ')
        .split(/\s+/)
        .filter((w) => w.length > 2 && !STOP_WORDS.has(w));

    const ambitionKeywords = tokenise(careerAmbitions);
    const interestKeywords = tokenise(careerInterest);
    // De-duplicate; interestKeywords is also included so a single keywords set
    // represents the full career intent of the student.
    const intentKeywords = [...new Set([...ambitionKeywords, ...interestKeywords])];

    // -- Step 4: Find career paths matching student's stream ---------------
    const allStreamCareerPaths = await CareerPath.find({ relatedStreams: academicStream });

    // Narrow to career paths that specifically match the student's career intent
    // (careerInterest / careerAmbitions). This prevents skills from unrelated careers
    // (e.g. Networking for an ML student) polluting the skill-gap analysis.
    // Uses bidirectional prefix matching so "Networking Engineer" matches "Network Engineer"
    // and "ML" matches "Machine Learning" etc.
    const wordMatches = (careerWord, kw) =>
      careerWord === kw ||
      careerWord.startsWith(kw) ||
      kw.startsWith(careerWord);

    let targetCareerPaths = [];
    let specificCareerMatch = false;
    if (intentKeywords.length > 0) {
      targetCareerPaths = allStreamCareerPaths.filter((cp) => {
        const careerWords = cp.careerName.toLowerCase().split(/\s+/);
        // ALL intent keywords must match (with prefix flexibility) a word in the career name
        return intentKeywords.every((kw) =>
          careerWords.some((cw) => wordMatches(cw, kw))
        );
      });
      specificCareerMatch = targetCareerPaths.length > 0;
    }
    // Fall back to all stream careers for skill-gap calculation only.
    // topCareerNames stays empty so Signal B doesn't fire broadly.
    if (targetCareerPaths.length === 0) {
      targetCareerPaths = allStreamCareerPaths;
    }

    // Career names used in signal B — only when a specific career match was found.
    // When falling back to all stream careers, topCareerNames is empty so Signal B
    // doesn't fire broadly for unrelated certs.
    const topCareerNames = specificCareerMatch
      ? targetCareerPaths.slice(0, 5).map((cp) => norm(cp.careerName))
      : [];

    // -- Step 5: Aggregate required skills and find gaps -------------------
    // Use ONLY the targeted career paths so that irrelevant skills don't appear
    // as gaps (e.g. Cisco Networking skills won't show for an ML Engineer student).
    const allCareerSkillsRaw = targetCareerPaths.flatMap((c) => c.requiredSkills || []);
    const uniqueCareerSkills = [...new Set(allCareerSkillsRaw)];

    const gapSkills = uniqueCareerSkills.filter(
      (skill) => !studentSkillSet.includes(norm(skill))
    );
    const gapSkillsNorm = gapSkills.map(norm);
    const totalGapSkills = gapSkills.length;

    // -- Step 6: Fetch all certification courses ---------------------------
    const allCertifications = await RuleCertification.find({});

    // -- Step 7: Score every certification ---------------------------------
    const scored = allCertifications.map((cert) => {
      const certCareersNorm  = (cert.relatedCareers || []).map(norm);
      const certCategoryNorm = norm(cert.category);
      const certTitleNorm    = norm(cert.courseTitle);
      const certSkillsNorm   = (cert.skillsCovered || []).map(norm);

      // [A] Skill-gap signal (0-40 pts)
      const gapSkillsCovered = (cert.skillsCovered || []).filter((s) =>
        gapSkillsNorm.includes(norm(s))
      );
      const alreadyHasSkills = (cert.skillsCovered || []).filter((s) =>
        studentSkillSet.includes(norm(s))
      );
      const signalA =
        totalGapSkills > 0
          ? (gapSkillsCovered.length / totalGapSkills) * 40
          : 0;

      // [B] Career path signal (0-20 pts)
      // Cert is tagged to one of the student's top (ambition-ranked) careers
      const signalB = certCareersNorm.some((c) => topCareerNames.includes(c)) ? 20 : 0;

      // [C] Career-interest signal (0-15 pts)
      // Cert category or relatedCareers matches the careerInterest text
      const interestNorm = norm(careerInterest);
      const signalC =
        interestNorm &&
        (certCategoryNorm.includes(interestNorm) ||
          certCareersNorm.some((c) => c.includes(interestNorm)))
          ? 15
          : 0;

      // [D] Career-ambitions signal (0-25 pts - independent of gap skills)
      // This fires even when the student has no skill gaps, ensuring ambition-
      // aligned certs are always surfaced.
      let signalD = 0;
      if (intentKeywords.length > 0) {
        // ALL intent keywords must appear in the SAME career name using bidirectional
        // prefix matching ("networking" matches "network" in "network engineer").
        const careerAmbitionHit = certCareersNorm.some((c) => {
          const cWords = c.split(/\s+/);
          return intentKeywords.every((kw) =>
            cWords.some((cw) => wordMatches(cw, kw))
          );
        });
        const categoryAmbitionHit = intentKeywords.some((kw) => certCategoryNorm.includes(kw));
        const titleAmbitionHit = intentKeywords.some((kw) => certTitleNorm.includes(kw));
        const skillAmbitionHit = certSkillsNorm.some((s) =>
          intentKeywords.some((kw) => s.includes(kw))
        );

        if (careerAmbitionHit)  signalD += 15;
        if (categoryAmbitionHit) signalD += 10;
        if (titleAmbitionHit && !careerAmbitionHit && !categoryAmbitionHit) signalD += 5;
        if (skillAmbitionHit && signalD === 0) signalD += 5;
      }

      const matchScore = Math.min(
        100,
        Math.round(signalA + signalB + signalC + signalD)
      );

      return {
        _id: cert._id,
        courseTitle: cert.courseTitle,
        platform: cert.platform,
        provider: cert.provider,
        category: cert.category,
        skillType: cert.skillType,
        level: cert.level,
        duration: cert.duration,
        isFree: cert.isFree,
        price: cert.price,
        url: cert.url,
        description: cert.description,
        skillsCovered: cert.skillsCovered,
        relatedCareers: cert.relatedCareers,
        matchScore,
        // Internal flag: cert has at least one direct career/ambition signal
        _careerMatched: signalB > 0 || signalD > 0,
        gapSkillsCovered,
        alreadyHasSkills,
      };
    });

    // -- Step 8: Keep certs that earned points AND are career-relevant
    // When the student has a career ambition, pure skill-overlap matches
    // (Signal A only) are excluded to prevent unrelated certs (e.g. AWS
    // for a Network Engineer) from appearing just because they share a
    // generic skill like "Networking" or "System Configuration".
    const relevant = scored.filter((c) => {
      if (c.matchScore === 0) return false;
      if (intentKeywords.length > 0 && !c._careerMatched) return false;
      return true;
    });
    relevant.forEach((c) => delete c._careerMatched);

    // -- Step 9: Split and sort --------------------------------------------
    const sortDesc = (a, b) => b.matchScore - a.matchScore;

    const technicalCerts  = relevant.filter((c) => c.skillType === 'Technical').sort(sortDesc);
    const softSkillsCerts = relevant.filter((c) => c.skillType === 'Soft Skills').sort(sortDesc);

    const skillGapSummary = {
      currentSkills: [...skills, ...interests].slice(0, 20),
      missingSkills: gapSkills,
      totalCareerSkillsNeeded: uniqueCareerSkills.length,
      totalGapSkills,
    };

    return res.status(200).json({
      success: true,
      studentStream: academicStream,
      careerAmbitions: careerAmbitions || '',
      careerInterest: careerInterest || '',
      skillGapSummary,
      technicalRecommendations: technicalCerts,
      softSkillsRecommendations: softSkillsCerts,
      totalMatches: relevant.length,
    });
  } catch (error) {
    console.error('Certification recommendation error:', error);
    return res.status(500).json({ success: false, error: error.message });
  }
};
