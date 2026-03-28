import { University } from '../models/University.js';
import { Career } from '../models/Career.js';
import { UniversityCourseData } from '../models/UniversityCourseData.js';
import { CareerSkillMapping } from '../models/CareerSkillMapping.js';
import { StudentRecommendation } from '../models/StudentRecommendation.js';
import { CertificationCourse } from '../models/CertificationCourse.js';
import { StudentCertificationRecommendation } from '../models/StudentCertificationRecommendation.js';

/**
 * Rule-Based Recommendation Engine
 * Uses weighted rule scoring: Z-Score thresholds, keyword matching,
 * skill set intersection, stream matching, and market demand lookup.
 */

class RecommendationEngine {
  /**
   * Calculate distance between student profile and university
   */
  static calculateUniversityScore(studentProfile, university) {
    let score = 0;
    let reasons = [];

    // Validate inputs
    const studentZ = parseFloat(studentProfile.zScore) || 0;
    const uniCutoff = parseFloat(university.cutoffZScore) || 1;

    // Z-Score matching (40 points max)
    if (studentZ >= uniCutoff) {
      const zScoreDiff = studentZ - uniCutoff;
      const zScoreBonus = Math.min(zScoreDiff * 20, 40);
      score += zScoreBonus;
      reasons.push(`Z-Score meets requirement (${studentZ} >= ${uniCutoff})`);
    } else if (uniCutoff > 0) {
      score += (studentZ / uniCutoff) * 30;
      reasons.push(`Z-Score close to requirement (${studentZ} vs ${uniCutoff})`);
    }

    // District preference (20 points max)
    if (studentProfile.preferredDistrict === university.district) {
      score += 20;
      reasons.push(`Located in preferred district (${university.district})`);
    } else {
      score += 5;
    }

    // University type & reputation (20 points max)
    if (university.type === 'Government') {
      score += 15;
      reasons.push(`Government university (more affordable)`);
    } else {
      // Private universities: check if budget allows
      const estimatedFee = 50000; // Placeholder
      if (parseInt(studentProfile.budgetRange) >= estimatedFee) {
        score += 18;
        reasons.push(`Private university within budget`);
      } else {
        score += 5;
        reasons.push(`Private university (exceeds budget, consider loans)`);
      }
    }

    // Scholarship availability (10 points max)
    if (university.scholarshipsAvailable) {
      score += 10;
      reasons.push(`Scholarships available`);
    }

    // Rating (10 points max)
    const rating = parseFloat(university.averageRating) || 0;
    const ratingCount = parseInt(university.ratingCount) || 0;
    if (ratingCount > 0 && rating > 0) {
      score += (rating / 5) * 10;
      reasons.push(`Good reputation (${rating} stars)`);
    }

    return {
      score: Math.min(Math.max(score, 0), 100), // Ensure score is between 0-100
      reasons,
      confidence: Math.min(Math.max(score / 100, 0), 1), // Ensure confidence is between 0-1
    };
  }

  /**
   * Calculate career recommendation score
   */
  static calculateCareerScore(studentProfile, career, careerSkills) {
    let score = 0;
    let reasons = [];

    // ── 1. Career ambition keyword matching (25 points) ─────────────────────
    // Tokenise the student's ambition text and match individual meaningful words
    // against the career's title, category, description and required skills.
    if (studentProfile.careerAmbitions && typeof studentProfile.careerAmbitions === 'string') {
      const ambitionWords = studentProfile.careerAmbitions
        .toLowerCase()
        .split(/[\s,]+/)
        .filter((w) => w.length > 2); // ignore tiny words

      const careerText = [
        career.title,
        career.category,
        career.description || '',
        ...(career.requiredSkills || []),
      ]
        .join(' ')
        .toLowerCase();

      const matchedWords = ambitionWords.filter((w) => careerText.includes(w));
      if (matchedWords.length > 0) {
        const ambitionScore = Math.min(
          (matchedWords.length / Math.max(ambitionWords.length, 1)) * 25,
          25
        );
        score += ambitionScore;
        reasons.push(`Aligns with your career goal`);
      }
    }

    // ── 2. Skills matching (35 points) ──────────────────────────────────────
    // Combine student's self-reported skills AND A/L subjects (subjects are also
    // skills: Biology, Physics, Mathematics, etc.)
    if (careerSkills && Array.isArray(careerSkills.requiredSkills)) {
      const studentSkills = new Set([
        ...(studentProfile.skills?.map((s) => s.toLowerCase()) || []),
        ...(studentProfile.subjects?.map((s) => s.toLowerCase()) || []),
      ]);
      const requiredSkills = careerSkills.requiredSkills || [];

      if (requiredSkills.length > 0) {
        const matchedSkills = requiredSkills.filter(
          (rs) => studentSkills.has(rs.skill?.toLowerCase())
        );
        const matchedCount = matchedSkills.length;
        const skillScore = (matchedCount / requiredSkills.length) * 35;
        score += skillScore || 0;
        if (matchedCount > 0) {
          const matchedNames = matchedSkills
            .slice(0, 3)
            .map((s) => s.skill)
            .join(', ');
          reasons.push(`Matched ${matchedCount} skill(s): ${matchedNames}`);
        }
      }
    }

    // ── 3. Interests matching (15 points) ───────────────────────────────────
    // Student's declared interests (e.g. "coding", "medicine", "art") matched
    // against career title + category + description + skills text.
    if (Array.isArray(studentProfile.interests) && studentProfile.interests.length > 0) {
      const careerText = [
        career.title,
        career.category,
        career.description || '',
        ...(career.requiredSkills || []),
      ]
        .join(' ')
        .toLowerCase();

      const matchedInterests = studentProfile.interests.filter((interest) =>
        careerText.includes(interest.toLowerCase())
      );
      if (matchedInterests.length > 0) {
        const interestScore = Math.min(
          (matchedInterests.length / studentProfile.interests.length) * 15,
          15
        );
        score += interestScore;
        reasons.push(`Matches your interests (${matchedInterests.slice(0, 2).join(', ')})`);
      }
    }

    // ── 4. Academic stream match (15 points) ────────────────────────────────
    if (careerSkills?.requiredEducation && Array.isArray(careerSkills.requiredEducation)) {
      const streamMatch = careerSkills.requiredEducation.some(
        (edu) => edu.toLowerCase().includes(studentProfile.academicStream?.toLowerCase() || '')
      );
      if (streamMatch) {
        score += 15;
        reasons.push(`${studentProfile.academicStream} stream suits this career`);
      }
    }

    // ── 5. Market demand bonus (10 points) ──────────────────────────────────
    if (careerSkills?.industryDemand) {
      const demandPoints = {
        'Very High': 10,
        High: 8,
        Medium: 5,
        Low: 2,
      };
      const demandScore = demandPoints[careerSkills.industryDemand] || 0;
      score += demandScore;
      if (demandScore >= 8) {
        reasons.push(`High market demand (${careerSkills.industryDemand})`);
      }
    }

    return {
      score: Math.min(Math.max(score, 0), 100),
      reasons,
      confidence: Math.min(Math.max(score / 100, 0), 1),
    };
  }

  /**
   * Generate university recommendations
   */
  static async getUniversityRecommendations(studentProfile, limit = 10) {
    try {
      // Check if cached recommendations exist
      const cachedRecommendation = await StudentRecommendation.findOne({
        userId: studentProfile.userId,
        recommendationType: 'university',
        expiresAt: { $gt: new Date() },
      });

      if (cachedRecommendation) {
        return cachedRecommendation.recommendations;
      }

      // Fetch all universities
      const universities = await University.find().lean();

      // Score each university
      const scoredUniversities = universities.map((uni) => {
        const { score, reasons, confidence } = this.calculateUniversityScore(
          studentProfile,
          uni
        );

        return {
          itemId: uni._id,
          itemName: uni.name,
          itemType: 'University',
          matchScore: score,
          reasonsForMatch: reasons,
          confidence,
          details: {
            type: uni.type,
            location: uni.location,
            district: uni.district,
            scholarshipsAvailable: uni.scholarshipsAvailable,
            rating: uni.averageRating,
          },
        };
      });

      // Sort by score and take top N
      const topRecommendations = scoredUniversities
        .sort((a, b) => b.matchScore - a.matchScore)
        .slice(0, limit)
        .map(rec => ({
          ...rec,
          matchScore: isNaN(rec.matchScore) ? 0 : rec.matchScore,
          confidence: isNaN(rec.confidence) ? 0 : rec.confidence,
        }));

      // Cache recommendations
      const recommendation = new StudentRecommendation({
        userId: studentProfile.userId,
        recommendationType: 'university',
        recommendations: topRecommendations,
        studentProfile,
        mlModel: {
          modelName: 'Rule-Based-Scoring',
          modelVersion: '1.0',
          hyperparameters: {},
        },
      });

      await recommendation.save();

      return topRecommendations;
    } catch (error) {
      console.error('Error generating university recommendations:', error);
      throw error;
    }
  }

  /**   * Calculate degree/course recommendation score
   */
  static calculateDegreeScore(studentProfile, course, university) {
    let score = 0;
    let reasons = [];

    // Validate inputs
    const studentZ = parseFloat(studentProfile.zScore) || 0;
    const courseCutoff = parseFloat(course.cutoffZScore) || 1;

    // Z-Score matching (35 points max)
    if (studentZ >= courseCutoff) {
      const zScoreDiff = studentZ - courseCutoff;
      const zScoreBonus = Math.min(zScoreDiff * 25, 35);
      score += zScoreBonus;
      reasons.push(`Your Z-Score qualifies (${studentZ.toFixed(2)} >= ${courseCutoff.toFixed(2)})`);
    } else if (courseCutoff > 0) {
      score += (studentZ / courseCutoff) * 25;
      reasons.push(`Close to Z-Score requirement (${studentZ.toFixed(2)} vs ${courseCutoff.toFixed(2)})`);
    }

    // Career ambition alignment (30 points)
    if (studentProfile.careerAmbitions && typeof studentProfile.careerAmbitions === 'string') {
      const ambition = studentProfile.careerAmbitions.toLowerCase();
      const courseName = course.courseName.toLowerCase();
      const category = course.category.toLowerCase();
      
      if (courseName.includes(ambition) || ambition.includes(category)) {
        score += 30;
        reasons.push(`Aligns with your career goal (${studentProfile.careerAmbitions})`);
      } else if (category.includes(ambition.split(' ')[0])) {
        score += 15;
        reasons.push(`Related to your career interest`);
      }
    }

    // Subject matching (20 points)
    if (Array.isArray(studentProfile.subjects) && Array.isArray(course.requiredSubjects)) {
      const matchingSubjects = studentProfile.subjects.filter(subj =>
        course.requiredSubjects.some(req => 
          req.toLowerCase().includes(subj.toLowerCase()) || 
          subj.toLowerCase().includes(req.toLowerCase())
        )
      );
      
      if (matchingSubjects.length > 0) {
        const subjectScore = Math.min((matchingSubjects.length / course.requiredSubjects.length) * 20, 20);
        score += subjectScore;
        reasons.push(`${matchingSubjects.length} matching subject(s)`);
      }
    }

    // Placement rate (10 points)
    const placementRate = parseFloat(course.placementRate) || 0;
    if (placementRate > 0) {
      score += (placementRate / 100) * 10;
      if (placementRate >= 80) {
        reasons.push(`Excellent placement rate (${placementRate}%)`);
      } else if (placementRate >= 60) {
        reasons.push(`Good placement rate (${placementRate}%)`);
      }
    }

    // University reputation boost (5 points)
    if (university) {
      const uniRating = parseFloat(university.averageRating) || 0;
      if (uniRating >= 4.0) {
        score += 5;
        reasons.push(`Offered by highly rated university`);
      } else if (uniRating >= 3.0) {
        score += 3;
      }
    }

    return {
      score: Math.min(Math.max(score, 0), 100),
      reasons,
      confidence: Math.min(Math.max(score / 100, 0), 1),
    };
  }

  /**
   * Generate degree/course recommendations with university pairing
   */
  static async getDegreeRecommendations(studentProfile, limit = 10) {
    try {
      const cachedRecommendation = await StudentRecommendation.findOne({
        userId: studentProfile.userId,
        recommendationType: 'degree',
        expiresAt: { $gt: new Date() },
      });

      if (cachedRecommendation) {
        return cachedRecommendation.recommendations;
      }

      // Fetch all courses and universities
      const courses = await UniversityCourseData.find().lean();
      const universities = await University.find().lean();

      // Create university map for quick lookup
      const universityMap = new Map(
        universities.map(uni => [uni._id.toString(), uni])
      );

      // Score each course
      const scoredDegrees = courses.map((course) => {
        const university = universityMap.get(course.universityId.toString());
        const { score, reasons, confidence } = this.calculateDegreeScore(
          studentProfile,
          course,
          university
        );

        return {
          itemId: course._id,
          itemName: course.courseName,
          itemType: 'Degree',
          matchScore: score,
          reasonsForMatch: reasons,
          confidence,
          details: {
            category: course.category,
            duration: course.duration,
            university: university ? {
              id: university._id,
              name: university.name,
              type: university.type,
              location: university.location,
              rating: university.averageRating,
            } : null,
            cutoffZScore: course.cutoffZScore,
            tuitionFee: course.tuitionFee,
            placementRate: course.placementRate,
            averageSalary: course.averageSalary,
            requiredSubjects: course.requiredSubjects,
            skillsProvided: course.skillsProvided,
          },
        };
      });

      // Sort by score and filter valid entries
      const topRecommendations = scoredDegrees
        .filter(rec => rec.details.university !== null) // Only include courses with valid universities
        .sort((a, b) => b.matchScore - a.matchScore)
        .slice(0, limit)
        .map(rec => ({
          ...rec,
          matchScore: isNaN(rec.matchScore) ? 0 : rec.matchScore,
          confidence: isNaN(rec.confidence) ? 0 : rec.confidence,
        }));

      // Cache recommendations
      const recommendation = new StudentRecommendation({
        userId: studentProfile.userId,
        recommendationType: 'degree',
        recommendations: topRecommendations,
        studentProfile,
        mlModel: {
          modelName: 'Rule-Based-DegreeMatching',
          modelVersion: '1.0',
          hyperparameters: {},
        },
      });

      await recommendation.save();

      return topRecommendations;
    } catch (error) {
      console.error('Error generating degree recommendations:', error);
      throw error;
    }
  }

  /**   * Generate career recommendations
   */
  static async getCareerRecommendations(studentProfile, limit = 10) {
    try {
      const cachedRecommendation = await StudentRecommendation.findOne({
        userId: studentProfile.userId,
        recommendationType: 'career',
        expiresAt: { $gt: new Date() },
      });

      if (cachedRecommendation) {
        return cachedRecommendation.recommendations;
      }

      // Fetch all careers
      const careers = await Career.find().lean();
      const careerSkills = await CareerSkillMapping.find().lean();

      // Create map for quick lookup
      const careerSkillsMap = new Map(
        careerSkills.map((cs) => [cs.careerId.toString(), cs])
      );

      // Score each career
      const scoredCareers = careers.map((career) => {
        const skillMapping = careerSkillsMap.get(career._id.toString());
        const { score, reasons, confidence } = this.calculateCareerScore(
          studentProfile,
          career,
          skillMapping
        );

        return {
          itemId: career._id,
          itemName: career.title,
          itemType: 'Career',
          matchScore: score,
          reasonsForMatch: reasons,
          confidence,
          details: {
            category: career.category,
            demandLevel: career.demandLevel,
            salaryRange: career.averageSalary,
            requiredSkills: skillMapping?.requiredSkills || [],
          },
        };
      });

      // Sort by score
      const topRecommendations = scoredCareers
        .sort((a, b) => b.matchScore - a.matchScore)
        .slice(0, limit)
        .map(rec => ({
          ...rec,
          matchScore: isNaN(rec.matchScore) ? 0 : rec.matchScore,
          confidence: isNaN(rec.confidence) ? 0 : rec.confidence,
        }));

      // Cache recommendations
      const recommendation = new StudentRecommendation({
        userId: studentProfile.userId,
        recommendationType: 'career',
        recommendations: topRecommendations,
        studentProfile,
        mlModel: {
          modelName: 'Rule-Based-SkillMatching',
          modelVersion: '1.0',
          hyperparameters: {},
        },
      });

      await recommendation.save();

      return topRecommendations;
    } catch (error) {
      console.error('Error generating career recommendations:', error);
      throw error;
    }
  }

  /**
   * Save user feedback for ML model improvement
   */
  static async saveFeedback(userId, recommendationId, feedback) {
    try {
      const result = await StudentRecommendation.findByIdAndUpdate(
        recommendationId,
        {
          userFeedback: {
            helpful: feedback.helpful,
            rating: feedback.rating,
            comments: feedback.comments,
            feedbackDate: new Date(),
          },
        },
        { new: true }
      );

      return result;
    } catch (error) {
      console.error('Error saving feedback:', error);
      throw error;
    }
  }

  /**
   * Analyze skill gaps between student and career requirements
   */
  static analyzeSkillGaps(studentProfile, careerSkills) {
    const currentSkills = new Set((studentProfile.subjects || []).map(s => s.toLowerCase()));
    const currentSkillsArray = Array.from(currentSkills);
    
    const requiredSkills = (careerSkills?.requiredSkills || []).map(s => 
      typeof s === 'string' ? s.toLowerCase() : s.skill?.toLowerCase()
    );
    
    const missingSkills = requiredSkills.filter(
      skill => !currentSkillsArray.includes(skill)
    );
    
    const skillsToDevelop = missingSkills.map((skill, index) => ({
      skillName: skill,
      priority: index < 2 ? 'High' : index < 4 ? 'Medium' : 'Low',
    }));

    return {
      currentSkills: currentSkillsArray,
      requiredSkills: requiredSkills,
      missingSkills: missingSkills,
      skillsToDevelop: skillsToDevelop,
    };
  }

  /**
   * Calculate certification course relevance score
   * Factors: Skill coverage, Career relevance, Skill gap reduction, Rating
   */
  static calculateCertificationScore(studentProfile, course, careerSkills, skillGaps) {
    let score = 0;
    let reasons = [];

    // Skill gap coverage (40 points max)
    const courseCoveredSkills = course.skillsCovered?.map(s => s.skillName?.toLowerCase()) || [];
    const skillGapsCovered = skillGaps.missingSkills.filter(skill =>
      courseCoveredSkills.includes(skill.toLowerCase())
    ).length;

    const skillGapPercentage = skillGapsCovered / Math.max(skillGaps.missingSkills.length, 1);
    score += skillGapPercentage * 40;
    
    if (skillGapsCovered > 0) {
      reasons.push(`Covers ${skillGapsCovered} missing skills you need`);
    }

    // Career relevance (30 points max)
    const careerMatches = course.careerPathMatches?.length || 0;
    if (careerMatches > 0) {
      score += 30;
      reasons.push(`Directly relevant to your career path`);
    } else if (courseCoveredSkills.some(skill =>
      careerSkills?.requiredSkills?.some(cs =>
        (typeof cs === 'string' ? cs : cs.skill)?.toLowerCase().includes(skill)
      )
    )) {
      score += 20;
      reasons.push(`Covers skills for your target career`);
    }

    // Rating & popularity (20 points max)
    const rating = parseFloat(course.rating?.average) || 0;
    if (rating > 0) {
      const ratingScore = (rating / 5) * 20;
      score += ratingScore || 0;
      
      if (rating >= 4.5) {
        reasons.push(`Highly rated (${rating}/5 stars)`);
      } else if (rating >= 4) {
        reasons.push(`Well-reviewed course (${rating}/5 stars)`);
      }
    }

    // Free/affordable (10 points max)
    if (course.price?.isFree) {
      score += 10;
      reasons.push(`Free course - no cost barrier`);
    } else if (course.price?.value && course.price.value < 100) {
      score += 8;
      reasons.push(`Affordable course (${course.price?.currency} ${course.price?.value})`);
    } else {
      score += 3;
    }

    return {
      score: Math.min(Math.max(score, 0), 100), // Ensure 0-100 range
      reasons,
      confidence: Math.min(Math.max(score / 100, 0), 1), // Ensure 0-1 range
      skillGapsCovered,
    };
  }

  /**
   * Get certification course recommendations based on career and skill gaps
   */
  static async getCertificationRecommendations(studentProfile, limit = 10) {
    try {
      // TEMPORARILY DISABLED CACHE FOR DEBUGGING
      // Check cache first
      // const cached = await StudentCertificationRecommendation.findOne({
      //   userId: studentProfile.userId,
      //   expiresAt: { $gt: new Date() },
      // });

      // if (cached) {
      //   return cached.certificationRecommendations;
      // }
      console.log('🔍 Generating fresh certification recommendations for user:', studentProfile.userId);

      // Get all certification courses
      const allCourses = await CertificationCourse.find().lean();

      if (allCourses.length === 0) {
        return [];
      }

      // Get career skills if available
      const primaryCareer = studentProfile.careerAmbitions?.[0];
      let careerSkills = null;

      if (primaryCareer) {
        const career = await Career.findOne({ title: primaryCareer }).lean();
        if (career) {
          careerSkills = await CareerSkillMapping.findOne({ careerId: career._id }).lean();
        }
      }

      // Analyze skill gaps
      const skillGaps = this.analyzeSkillGaps(studentProfile, careerSkills);

      // Score each course
      const scoredCourses = allCourses.map(course => {
        const scoring = this.calculateCertificationScore(
          studentProfile,
          course,
          careerSkills,
          skillGaps
        );

        return {
          itemId: course._id,
          itemName: course.courseTitle,
          matchScore: scoring.score,
          confidence: scoring.confidence,
          reasonsForMatch: scoring.reasons,
          skillGapsCovered: course.skillsCovered
            ?.filter(s =>
              skillGaps.missingSkills.includes(s.skillName?.toLowerCase())
            )
            ?.map(s => s.skillName),
          careerRelevance: primaryCareer || 'Based on academic focus',
          details: {
            platform: course.platform,
            provider: course.provider,
            skillType: course.skillType,
            duration: course.duration,
            price: course.price,
            rating: course.rating,
            certificateIncluded: course.certificateIncluded,
            url: course.url,
            learningOutcomes: course.learningOutcomes,
            level: course.level,
          },
        };
      });

      console.log(`📊 Scored ${scoredCourses.length} courses`);
      console.log(`Top 3 scores:`, scoredCourses.slice(0, 3).map(c => `${c.itemName}: ${c.matchScore}`));

      // Sort by score (descending) and take all courses with score > 0
      const recommendations = scoredCourses
        .filter(rec => rec.matchScore > 0) // Only include courses with positive scores
        .sort((a, b) => b.matchScore - a.matchScore)
        .slice(0, limit)
        .map(rec => ({
          ...rec,
          matchScore: isNaN(rec.matchScore) ? 0 : rec.matchScore,
          confidence: isNaN(rec.confidence) ? 0 : rec.confidence,
        }));

      console.log(`✅ Returning ${recommendations.length} recommendations (filtered from ${scoredCourses.length} total)`);

      // Cache the recommendations
      const cacheRecord = new StudentCertificationRecommendation({
        userId: studentProfile.userId,
        certificationRecommendations: recommendations,
        studentProfile: {
          userId: studentProfile.userId,
          careerAmbitions: studentProfile.careerAmbitions,
          skills: studentProfile.subjects,
          academicStream: studentProfile.academicStream,
          subjects: studentProfile.subjects,
        },
        skillGapAnalysis: skillGaps,
        mlModel: {
          modelName: 'Rule-Based Certification Matching',
          version: '1.0',
          algorithm: 'Rule-Based Skill Gap Analysis',
          hyperparameters: {
            similarityThreshold: 0.5,
            skillGapWeight: 0.4,
            careerRelevanceWeight: 0.3,
          },
        },
        expiresAt: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000), // 30 days
      });

      await cacheRecord.save();

      return recommendations;
    } catch (error) {
      console.error('Error getting certification recommendations:', error);
      throw error;
    }
  }

  /**
   * Save certification feedback
   */
  static async saveCertificationFeedback(userId, courseId, feedback) {
    try {
      const result = await StudentCertificationRecommendation.findOneAndUpdate(
        { userId },
        {
          'userFeedback.helpful': feedback.helpful,
          'userFeedback.rating': feedback.rating,
          'userFeedback.comments': feedback.comments,
          $addToSet: { 'userFeedback.enrolledCourses': courseId },
        },
        { new: true }
      );

      return result;
    } catch (error) {
      console.error('Error saving certification feedback:', error);
      throw error;
    }
  }
}

export default RecommendationEngine;
