import PDFDocument from 'pdfkit';
import { StudentProfile } from '../models/StudentProfile.js';
import { CV } from '../models/CV.js';
import { Career } from '../models/Career.js';

class CVGeneratorService {
  /**
   * Generate CV from custom form data
   * @param {String} userId - User ID
   * @param {String} studentProfileId - Student profile ID  
   * @param {Object} cvData - Custom CV data from form
   * @param {String} templateStyle - Template style
   * @returns {Promise<Object>} Created CV
   */
  async generateCVFromCustomData(userId, studentProfileId, cvData, templateStyle = 'modern') {
    try {
      // Format the data for CV model
      const formattedData = {
        userId,
        studentProfile: studentProfileId,
        templateStyle,
        personalInfo: cvData.personalInfo,
        professionalSummary: {
          content: cvData.professionalSummary || '',
          aiGenerated: false,
          customized: true,
        },
        experience: cvData.experience.map(exp => ({
          position: exp.position,
          company: exp.company,
          duration: {
            startDate: exp.startDate,
            endDate: exp.endDate,
          },
          description: exp.description,
          aiEnhanced: false,
          achievements: exp.achievements ? exp.achievements.split(',').map(a => a.trim()).filter(Boolean) : [],
        })),
        education: cvData.education.map(edu => ({
          degree: edu.degree,
          institution: edu.institution,
          field: edu.field,
          duration: {
            startDate: edu.startDate,
            endDate: edu.endDate,
          },
          gpa: edu.gpa,
          achievements: edu.achievements ? edu.achievements.split(',').map(a => a.trim()).filter(Boolean) : [],
        })),
        skills: cvData.skills.map(skill => ({
          category: skill.category,
          items: skill.items ? skill.items.split(',').map(i => i.trim()).filter(Boolean) : [],
        })),
        projects: cvData.projects.map(proj => ({
          title: proj.title,
          description: proj.description,
          technologies: proj.technologies ? proj.technologies.split(',').map(t => t.trim()).filter(Boolean) : [],
          link: proj.link,
          date: proj.date,
        })),
        certifications: cvData.certifications.map(cert => ({
          name: cert.name,
          issuer: cert.issuer,
          date: cert.date,
          credentialUrl: cert.credentialUrl,
        })),
        languages: cvData.languages || [],
        generationMethod: 'custom',
        completionPercentage: this._calculateCompletionPercentage({
          personalInfo: true,
          summary: !!cvData.professionalSummary,
          experience: cvData.experience.length > 0,
          education: cvData.education.length > 0,
          skills: cvData.skills.length > 0,
          projects: cvData.projects.length > 0,
          certifications: cvData.certifications.length > 0,
        }),
        status: 'draft',
        versions: [
          {
            versionNumber: 1,
            createdAt: new Date(),
            changes: 'Initial CV generation from custom form',
          },
        ],
      };

      const cv = new CV(formattedData);
      await cv.save();
      return cv;
    } catch (error) {
      throw new Error(`Error generating CV from custom data: ${error.message}`);
    }
  }

  /**
   * Generate professional summary using AI enhancement
   * @param {Object} studentProfile - Student profile data
   * @param {Object} careerPath - Career information
   * @returns {Promise<Object>} Generated summary with AI content
   */
  async generateProfessionalSummary(studentProfile, careerPath) {
    try {
      // Rule-based summary generation
      const summary = this._generateSummaryText(studentProfile, careerPath);

      return {
        content: summary,
        aiGenerated: true,
        customized: false,
      };
    } catch (error) {
      throw new Error(`Error generating summary: ${error.message}`);
    }
  }

  /**
   * Generate experience section from profile data
   * @param {Object} studentProfile - Student profile
   * @returns {Array} Experience entries
   */
  async generateExperience(studentProfile) {
    const experience = [];

    // If student has internship or work experience data
    if (studentProfile?.internshipExperience && Array.isArray(studentProfile.internshipExperience) && studentProfile.internshipExperience.length > 0) {
      studentProfile.internshipExperience.forEach((exp) => {
        if (exp) {
          experience.push({
            position: exp.position || 'Intern',
            company: exp.company || 'Organization',
            duration: {
              startDate: exp.startDate || '',
              endDate: exp.endDate || 'Present',
            },
            description: this._generateExperienceDescription(exp),
            aiEnhanced: true,
            achievements: this._generateAchievements(exp),
          });
        }
      });
    }

    // Generate template experience based on career aspirations
    if (studentProfile?.careerAspirations && Array.isArray(studentProfile.careerAspirations) && studentProfile.careerAspirations.length > 0 && experience.length === 0) {
      experience.push({
        position: `${studentProfile.careerAspirations[0]} Specialist`,
        company: '[Company Name]',
        duration: {
          startDate: '[Start Date]',
          endDate: '[End Date]',
        },
        description: `Contributed to [project/initiative] in ${studentProfile.careerAspirations[0]} domain`,
        aiEnhanced: false,
        achievements: [
          'Led technical initiatives',
          'Improved processes or metrics',
          'Collaborated with cross-functional teams',
        ],
      });
    }

    return experience;
  }

  /**
   * Generate education section from profile
   * @param {Object} studentProfile - Student profile
   * @returns {Array} Education entries
   */
  async generateEducation(studentProfile) {
    const education = [];

    // Primary education (university)
    if (studentProfile?.university) {
      education.push({
        degree: studentProfile.degreeLevel || 'Bachelor of Science',
        institution: studentProfile.university,
        field: (studentProfile.majorSubjects && Array.isArray(studentProfile.majorSubjects) && studentProfile.majorSubjects.length > 0) 
          ? studentProfile.majorSubjects[0] 
          : 'Computer Science',
        duration: {
          startDate: studentProfile.enrollmentYear || '2020',
          endDate: studentProfile.expectedGraduationYear || 'Present',
        },
        gpa: studentProfile.gpa || '',
        achievements: this._generateEducationAchievements(studentProfile),
      });

      // Relevant coursework highlights
      if (studentProfile.subjects && Array.isArray(studentProfile.subjects) && studentProfile.subjects.length > 0) {
        const topSubjects = studentProfile.subjects.slice(0, 5).join(', ');
        education[0].achievements.push(`Relevant Coursework: ${topSubjects}`);
      }
    }

    return education;
  }

  /**
   * Generate skills section from profile
   * @param {Object} studentProfile - Student profile
   * @returns {Array} Skills organized by category
   */
  async generateSkills(studentProfile) {
    const skills = [];

    // Technical skills
    if (studentProfile?.subjects && Array.isArray(studentProfile.subjects) && studentProfile.subjects.length > 0) {
      skills.push({
        category: 'Technical Skills',
        items: studentProfile.subjects.slice(0, 8),
      });
    }

    // Soft skills (rule-based)
    const softSkills = [
      'Communication',
      'Problem Solving',
      'Leadership',
      'Teamwork',
      'Critical Thinking',
      'Adaptability',
    ];
    skills.push({
      category: 'Soft Skills',
      items: softSkills,
    });

    // Languages
    if (studentProfile?.languages && Array.isArray(studentProfile.languages) && studentProfile.languages.length > 0) {
      const languageItems = studentProfile.languages.map((lang) => lang?.language || lang).filter(Boolean);
      if (languageItems.length > 0) {
        skills.push({
          category: 'Languages',
          items: languageItems,
        });
      }
    }

    return skills;
  }

  /**
   * Generate projects section from certifications and portfolio
   * @param {Object} studentProfile - Student profile
   * @returns {Array} Project entries
   */
  async generateProjects(studentProfile) {
    const projects = [];

    // Add sample projects based on career interests
    if (studentProfile?.careerAspirations && Array.isArray(studentProfile.careerAspirations) && studentProfile.careerAspirations.length > 0) {
      const career = studentProfile.careerAspirations[0];
      const projectTemplates = this._getProjectTemplatesForCareer(career);

      projectTemplates.forEach((template) => {
        projects.push({
          title: template.title,
          description: template.description,
          technologies: template.technologies || [],
          link: '',
          date: new Date().getFullYear().toString(),
        });
      });
    }

    return projects;
  }

  /**
   * Generate certifications from completed courses
   * @param {Object} studentProfile - Student profile
   * @returns {Array} Certifications
   */
  async generateCertifications(studentProfile) {
    const certifications = [];

    // Add placeholder certifications based on career aspirations
    if (studentProfile?.careerAspirations && Array.isArray(studentProfile.careerAspirations) && studentProfile.careerAspirations.length > 0) {
      const certMaps = {
        'Software Engineer': [
          {
            name: 'AWS Solutions Architect Associate',
            issuer: 'Amazon Web Services',
            date: 'In Progress',
          },
          {
            name: 'Google Cloud Professional',
            issuer: 'Google Cloud',
            date: 'Planned',
          },
        ],
        'Data Scientist': [
          {
            name: 'Google Data Analytics Certificate',
            issuer: 'Google',
            date: 'In Progress',
          },
        ],
        'Product Manager': [
          {
            name: 'Reforge Product Management',
            issuer: 'Reforge',
            date: 'Planned',
          },
        ],
      };

      const career = studentProfile.careerAspirations[0];
      if (certMaps[career]) {
        certifications.push(...certMaps[career]);
      }
    }

    return certifications;
  }

  /**
   * Create/Update CV from student profile
   * @param {String} userId - User ID
   * @param {String} studentProfileId - Student profile ID
   * @param {String} templateStyle - Template style preference
   * @returns {Promise<Object>} Created CV
   */
  async generateCVFromProfile(userId, studentProfileId, templateStyle = 'modern') {
    try {
      // Fetch student profile
      const studentProfile = await StudentProfile.findById(studentProfileId).lean();
      if (!studentProfile) {
        throw new Error('Student profile not found');
      }

      // Fetch career information if available
      let careerPath = null;
      if (studentProfile.careerAspirations && studentProfile.careerAspirations.length > 0) {
        careerPath = await Career.findOne({
          careerName: studentProfile.careerAspirations[0],
        }).lean();
      }

      // Generate CV sections
      const [summary, experience, education, skills, projects, certifications] = await Promise.all(
        [
          this.generateProfessionalSummary(studentProfile, careerPath),
          this.generateExperience(studentProfile),
          this.generateEducation(studentProfile),
          this.generateSkills(studentProfile),
          this.generateProjects(studentProfile),
          this.generateCertifications(studentProfile),
        ]
      );

      // Create CV document
      const cv = new CV({
        userId,
        studentProfile: studentProfileId,
        templateStyle,
        personalInfo: {
          fullName: `${studentProfile.firstName || 'Student'} ${studentProfile.lastName || ''}`.trim(),
          email: studentProfile.email || '',
          phone: studentProfile.phone || '',
          location: studentProfile.location || '',
          linkedinUrl: studentProfile.linkedinUrl || '',
          portfolioUrl: studentProfile.portfolioUrl || '',
        },
        professionalSummary: summary,
        experience,
        education,
        skills,
        projects,
        certifications,
        languages: this._formatLanguages(studentProfile.languages),
        generationMethod: 'auto-generated',
        aiModel: {
          modelName: 'CVGeneratorService',
          version: '1.0',
          algorithm: 'Rule-based + AI Enhancement',
        },
        completionPercentage: this._calculateCompletionPercentage({
          personalInfo: true,
          summary: !!summary.content,
          experience: experience.length > 0,
          education: education.length > 0,
          skills: skills.length > 0,
          projects: projects.length > 0,
          certifications: certifications.length > 0,
        }),
        status: 'draft',
        versions: [
          {
            versionNumber: 1,
            createdAt: new Date(),
            changes: 'Initial CV generation',
          },
        ],
      });

      await cv.save();
      return cv;
    } catch (error) {
      throw new Error(`Error generating CV: ${error.message}`);
    }
  }

  /**
   * Update specific CV section
   * @param {String} cvId - CV ID
   * @param {String} section - Section name to update
   * @param {Object} data - Updated section data
   * @returns {Promise<Object>} Updated CV
   */
  async updateCVSection(cvId, section, data) {
    try {
      const cv = await CV.findById(cvId);
      if (!cv) {
        throw new Error('CV not found');
      }

      // Update section
      if (section === 'personalInfo') {
        cv.personalInfo = { ...cv.personalInfo, ...data };
      } else if (section === 'professionalSummary') {
        cv.professionalSummary = { ...cv.professionalSummary, ...data };
      } else if (['experience', 'education', 'skills', 'projects', 'certifications', 'languages'].includes(section)) {
        cv[section] = data;
      } else {
        throw new Error('Invalid section');
      }

      // Recalculate completion
      cv.completionPercentage = this._calculateCompletionPercentage(cv);

      // Create version entry
      cv.currentVersion += 1;
      cv.versions.push({
        versionNumber: cv.currentVersion,
        createdAt: new Date(),
        changes: `Updated ${section}`,
      });

      cv.updatedAt = new Date();
      await cv.save();

      return cv;
    } catch (error) {
      throw new Error(`Error updating CV section: ${error.message}`);
    }
  }

  /**
   * AI-enhance a text section (summary or description)
   * @param {String} text - Original text
   * @param {String} context - Context (e.g., 'professional', 'achievement')
   * @returns {Promise<String>} Enhanced text
   */
  async enhanceTextWithAI(text, context = 'professional') {
    try {
      // Rule-based enhancement logic
      const enhancements = this._applyTextEnhancements(text, context);
      return enhancements;
    } catch (error) {
      throw new Error(`Error enhancing text: ${error.message}`);
    }
  }

  /**
   * Get CV by ID
   * @param {String} cvId - CV ID
   * @returns {Promise<Object>} CV document
   */
  async getCVById(cvId) {
    try {
      return await CV.findById(cvId).lean();
    } catch (error) {
      throw new Error(`Error fetching CV: ${error.message}`);
    }
  }

  /**
   * Get user's CVs
   * @param {String} userId - User ID
   * @returns {Promise<Array>} Array of CVs
   */
  async getUserCVs(userId) {
    try {
      return await CV.find({ userId }).sort({ createdAt: -1 }).lean();
    } catch (error) {
      throw new Error(`Error fetching user CVs: ${error.message}`);
    }
  }

  /**
   * Delete CV
   * @param {String} cvId - CV ID
   * @returns {Promise<Object>} Deletion result
   */
  async deleteCV(cvId) {
    try {
      const result = await CV.deleteOne({ _id: cvId });
      if (result.deletedCount === 0) {
        throw new Error('CV not found');
      }
      return { success: true, message: 'CV deleted successfully' };
    } catch (error) {
      throw new Error(`Error deleting CV: ${error.message}`);
    }
  }

  // ============ PRIVATE HELPER METHODS ============

  /**
   * Generate professional summary text using rules
   * @private
   */
  _generateSummaryText(profile, careerPath) {
    const career = profile.careerAspirations?.[0] || 'Professional';
    const skills = profile.subjects?.slice(0, 3)?.join(', ') || 'Technical Skills';
    const education = profile.university || 'University';

    return `Motivated ${career} with strong foundation in ${skills}. 
${education} student with passion for innovative problem-solving and commitment to continuous learning. 
Seeking opportunities to apply technical expertise and collaborative skills in a dynamic team environment.`;
  }

  /**
   * Generate experience description with AI enhancement
   * @private
   */
  _generateExperienceDescription(exp) {
    if (exp?.description) return exp.description;

    const actionVerbs = [
      'Developed',
      'Implemented',
      'Collaborated',
      'Designed',
      'Optimized',
      'Managed',
    ];
    const verb = actionVerbs[Math.floor(Math.random() * actionVerbs.length)];

    return `${verb} solutions and contributed to team initiatives at ${exp?.company || 'the organization'}`;
  }

  /**
   * Generate achievements from experience
   * @private
   */
  _generateAchievements(exp) {
    const achievements = exp?.achievements || [];

    // Add default achievements if none provided
    if (achievements.length === 0) {
      achievements.push(
        'Applied technical expertise to solve business challenges',
        'Collaborated with team members on multiple projects',
        'Demonstrated commitment to professional growth'
      );
    }

    return achievements;
  }

  /**
   * Generate education achievements
   * @private
   */
  _generateEducationAchievements(profile) {
    const achievements = [];

    if (profile?.gpa) {
      achievements.push(`GPA: ${profile.gpa}`);
    }

    if (profile?.awards && Array.isArray(profile.awards) && profile.awards.length > 0) {
      achievements.push(...profile.awards.slice(0, 2));
    }

    if (achievements.length === 0) {
      achievements.push('Dean\'s List or similar honors');
      achievements.push('Active participation in academic clubs and organizations');
    }

    return achievements;
  }

  /**
   * Get project templates for career
   * @private
   */
  _getProjectTemplatesForCareer(career) {
    const projectMap = {
      'Software Engineer': [
        {
          title: 'Full-Stack Web Application',
          description: 'Built scalable web application using modern tech stack',
          technologies: ['React', 'Node.js', 'MongoDB', 'Docker'],
        },
        {
          title: 'API Development Project',
          description: 'Designed and implemented RESTful APIs for internal tools',
          technologies: ['Node.js', 'Express', 'PostgreSQL', 'Jest'],
        },
      ],
      'Data Scientist': [
        {
          title: 'Predictive Analytics Model',
          description: 'Developed ML model for data-driven insights',
          technologies: ['Python', 'TensorFlow', 'Pandas', 'Scikit-learn'],
        },
        {
          title: 'Data Visualization Dashboard',
          description: 'Created interactive dashboards for stakeholder reporting',
          technologies: ['Python', 'Tableau', 'SQL', 'Power BI'],
        },
      ],
      'Product Manager': [
        {
          title: 'Product Strategy & Roadmap',
          description: 'Developed comprehensive product strategy aligned with business goals',
          technologies: ['Product Management', 'Market Research', 'Analytics'],
        },
      ],
      'UX Designer': [
        {
          title: 'Mobile App UI/UX Design',
          description: 'Designed intuitive user interface for mobile application',
          technologies: ['Figma', 'Sketch', 'User Research', 'Prototyping'],
        },
      ],
    };

    return projectMap[career] || projectMap['Software Engineer'];
  }

  /**
   * Calculate CV completion percentage
   * @private
   */
  _calculateCompletionPercentage(cvData) {
    const sections = {
      personalInfo: !!cvData.personalInfo?.fullName,
      summary: !!cvData.professionalSummary?.content,
      experience: Array.isArray(cvData.experience) && cvData.experience.length > 0,
      education: Array.isArray(cvData.education) && cvData.education.length > 0,
      skills: Array.isArray(cvData.skills) && cvData.skills.length > 0,
      projects: Array.isArray(cvData.projects) && cvData.projects.length > 0,
      certifications: Array.isArray(cvData.certifications) && cvData.certifications.length > 0,
    };

    const completed = Object.values(sections).filter(Boolean).length;
    return Math.round((completed / Object.keys(sections).length) * 100);
  }

  /**
   * Apply text enhancements for professional tone
   * @private
   */
  _applyTextEnhancements(text, context) {
    if (!text) return '';

    // Replace weak verbs with stronger ones
    const weakVerbMap = {
      'did': 'accomplished',
      'helped': 'contributed to',
      'worked on': 'spearheaded',
      'tried': 'successfully implemented',
      'made': 'engineered',
    };

    let enhanced = text;
    Object.entries(weakVerbMap).forEach(([weak, strong]) => {
      const regex = new RegExp(`\\b${weak}\\b`, 'gi');
      enhanced = enhanced.replace(regex, strong);
    });

    // Add quantifiable metrics if missing
    if (context === 'achievement' && !enhanced.match(/\d+%|[\$\d]+/)) {
      enhanced += ' (quantifiable results to be added)';
    }

    return enhanced.charAt(0).toUpperCase() + enhanced.slice(1);
  }

  /**
   * Format languages for CV model
   * @private
   */
  _formatLanguages(languages) {
    if (!languages || !Array.isArray(languages)) {
      return [];
    }

    return languages.map(lang => {
      // If already formatted correctly
      if (typeof lang === 'object' && lang.language) {
        return {
          language: lang.language,
          proficiency: lang.proficiency || 'Intermediate'
        };
      }
      // If it's just a string
      if (typeof lang === 'string') {
        return {
          language: lang,
          proficiency: 'Intermediate'
        };
      }
      return null;
    }).filter(Boolean);
  }

  /**
   * Generate a real PDF from CV data using pdfkit.
   * Returns a Promise that resolves to a Buffer.
   */
  generatePDFContent(cv) {
    return new Promise((resolve, reject) => {
      try {
        const style = cv.templateStyle || 'modern';
        const doc = new PDFDocument({ margin: 50 });
        const chunks = [];
        doc.on('data', chunk => chunks.push(chunk));
        doc.on('end', () => resolve(Buffer.concat(chunks)));
        doc.on('error', reject);

        // ── Per-template theme config ────────────────────────────────
        const themes = {
          modern: {
            primaryColor: '#4F46E5',   // indigo
            textColor: '#111827',
            mutedColor: '#6B7280',
            headerFont: 'Helvetica-Bold',
            bodyFont: 'Helvetica',
            nameSize: 24,
            sectionSize: 12,
            bodySize: 10,
            sectionStyle: 'line',      // underline rule after header
          },
          classic: {
            primaryColor: '#1a1a1a',
            textColor: '#1a1a1a',
            mutedColor: '#555555',
            headerFont: 'Times-Bold',
            bodyFont: 'Times-Roman',
            nameSize: 22,
            sectionSize: 12,
            bodySize: 10,
            sectionStyle: 'double',    // double horizontal rule
          },
          minimal: {
            primaryColor: '#374151',
            textColor: '#374151',
            mutedColor: '#9CA3AF',
            headerFont: 'Helvetica-Bold',
            bodyFont: 'Helvetica',
            nameSize: 26,
            sectionSize: 11,
            bodySize: 10,
            sectionStyle: 'dot',       // no rule, just spaced uppercase label
          },
          creative: {
            primaryColor: '#0891B2',   // cyan
            textColor: '#1e293b',
            mutedColor: '#64748B',
            headerFont: 'Helvetica-Bold',
            bodyFont: 'Helvetica',
            nameSize: 26,
            sectionSize: 12,
            bodySize: 10,
            sectionStyle: 'bar',       // colored left bar before header text
          },
        };

        const t = themes[style] || themes.modern;

        // ── Helpers ──────────────────────────────────────────────────
        const hexToRgb = (hex) => {
          const r = parseInt(hex.slice(1, 3), 16);
          const g = parseInt(hex.slice(3, 5), 16);
          const b = parseInt(hex.slice(5, 7), 16);
          return [r, g, b];
        };
        const [pr, pg, pb] = hexToRgb(t.primaryColor);

        const drawSectionTitle = (title) => {
          doc.moveDown(0.4);
          if (t.sectionStyle === 'line') {
            doc.fontSize(t.sectionSize).font(t.headerFont)
              .fillColor(t.primaryColor)
              .text(title.toUpperCase(), { characterSpacing: 1 });
            doc.fillColor(t.primaryColor)
              .moveTo(50, doc.y).lineTo(545, doc.y).strokeColor(t.primaryColor).lineWidth(1.5).stroke();
            doc.strokeColor('#000000').lineWidth(1); // reset
          } else if (t.sectionStyle === 'double') {
            doc.moveTo(50, doc.y).lineTo(545, doc.y).strokeColor(t.textColor).lineWidth(0.5).stroke();
            doc.moveDown(0.15);
            doc.fontSize(t.sectionSize).font(t.headerFont)
              .fillColor(t.textColor)
              .text(title.toUpperCase(), { align: 'center' });
            doc.moveTo(50, doc.y).lineTo(545, doc.y).strokeColor(t.textColor).lineWidth(0.5).stroke();
            doc.strokeColor('#000000').lineWidth(1);
          } else if (t.sectionStyle === 'dot') {
            // minimal: just muted uppercase label, no lines
            doc.fontSize(t.sectionSize).font(t.headerFont)
              .fillColor(t.mutedColor)
              .text(title.toUpperCase(), { characterSpacing: 2 });
          } else if (t.sectionStyle === 'bar') {
            // creative: filled color rectangle left of label
            const barY = doc.y;
            doc.rect(50, barY, 4, 14).fill(t.primaryColor).fillColor(t.textColor);
            doc.fontSize(t.sectionSize).font(t.headerFont)
              .fillColor(t.primaryColor)
              .text(title.toUpperCase(), 60, barY, { characterSpacing: 0.5 });
          }
          doc.moveDown(0.4);
          doc.fillColor(t.textColor); // always reset fill to default
        };

        const bullet = t.sectionStyle === 'creative' ? '›' : '•';

        // ── Personal Info / Header ───────────────────────────────────
        if (cv.personalInfo) {
          const { fullName, email, phone, location, linkedinUrl, portfolioUrl } = cv.personalInfo;

          if (style === 'creative') {
            // Creative: colored name, tagline bar
            doc.rect(50, 50, 495, 52).fill(t.primaryColor);
            doc.fontSize(t.nameSize).font(t.headerFont).fillColor('#FFFFFF')
              .text(fullName || 'Curriculum Vitae', 60, 58, { width: 480 });
            doc.y = 110;
            doc.fillColor(t.textColor);
          } else {
            const nameAlign = style === 'classic' ? 'center' : 'left';
            doc.fontSize(t.nameSize).font(t.headerFont)
              .fillColor(t.primaryColor)
              .text(fullName || 'Curriculum Vitae', { align: nameAlign });
          }

          const contactParts = [];
          if (email) contactParts.push(email);
          if (phone) contactParts.push(phone);
          if (location) contactParts.push(location);

          doc.moveDown(0.3);
          doc.fontSize(9).font(t.bodyFont).fillColor(t.mutedColor);
          if (contactParts.length > 0) {
            const contactAlign = style === 'classic' ? 'center' : 'left';
            doc.text(contactParts.join('  |  '), { align: contactAlign });
          }
          if (linkedinUrl) doc.text(`LinkedIn: ${linkedinUrl}`, { align: style === 'classic' ? 'center' : 'left' });
          if (portfolioUrl) doc.text(`Portfolio: ${portfolioUrl}`, { align: style === 'classic' ? 'center' : 'left' });
          doc.fillColor(t.textColor);

          if (style === 'minimal') {
            doc.moveDown(0.8);
            doc.moveTo(50, doc.y).lineTo(545, doc.y).strokeColor(t.mutedColor).lineWidth(0.5).stroke();
            doc.strokeColor('#000000').lineWidth(1);
          } else if (style !== 'creative') {
            doc.moveDown(0.5);
            doc.moveTo(50, doc.y).lineTo(545, doc.y).strokeColor(t.primaryColor).lineWidth(2).stroke();
            doc.strokeColor('#000000').lineWidth(1);
          }
          doc.moveDown(0.6);
        }

        // ── Professional Summary ─────────────────────────────────────
        if (cv.professionalSummary?.content) {
          drawSectionTitle('Professional Summary');
          doc.fontSize(t.bodySize).font(t.bodyFont).fillColor(t.textColor)
            .text(cv.professionalSummary.content, { align: 'justify' });
          doc.moveDown(0.8);
        }

        // ── Work Experience ──────────────────────────────────────────
        if (cv.experience && cv.experience.length > 0) {
          drawSectionTitle('Work Experience');
          cv.experience.forEach(exp => {
            doc.fontSize(11).font(t.headerFont).fillColor(t.textColor)
              .text(exp.position || '');
            const companyLine = [exp.company, exp.location].filter(Boolean).join(' — ');
            let dateLine = '';
            if (exp.duration) {
              dateLine = `${exp.duration.startDate || ''} – ${exp.current ? 'Present' : (exp.duration.endDate || '')}`;
            }
            doc.fontSize(t.bodySize).font(t.bodyFont);
            if (companyLine) doc.fillColor(t.primaryColor).text(companyLine);
            if (dateLine) doc.fillColor(t.mutedColor).text(dateLine);
            doc.fillColor(t.textColor);
            if (exp.description) doc.text(exp.description, { align: 'justify' });
            if (exp.achievements && exp.achievements.length > 0) {
              exp.achievements.forEach(ach => doc.text(`${bullet} ${ach}`));
            }
            doc.moveDown(0.6);
          });
        }

        // ── Education ────────────────────────────────────────────────
        if (cv.education && cv.education.length > 0) {
          drawSectionTitle('Education');
          cv.education.forEach(edu => {
            const degreeField = [edu.degree, edu.field].filter(Boolean).join(' in ');
            doc.fontSize(11).font(t.headerFont).fillColor(t.textColor)
              .text(degreeField || edu.institution || '');
            doc.fontSize(t.bodySize).font(t.bodyFont);
            if (edu.institution) doc.fillColor(t.primaryColor).text(edu.institution);
            if (edu.duration) {
              doc.fillColor(t.mutedColor).text(`${edu.duration.startDate || ''} – ${edu.duration.endDate || ''}`);
            }
            doc.fillColor(t.textColor);
            if (edu.gpa) doc.text(`GPA: ${edu.gpa}`);
            if (edu.achievements && edu.achievements.length > 0) {
              edu.achievements.forEach(ach => doc.text(`${bullet} ${ach}`));
            }
            doc.moveDown(0.6);
          });
        }

        // ── Skills ───────────────────────────────────────────────────
        if (cv.skills && cv.skills.length > 0) {
          drawSectionTitle('Skills');
          cv.skills.forEach(skillGroup => {
            if (skillGroup.category) {
              doc.fontSize(t.bodySize).font(t.headerFont).fillColor(t.primaryColor)
                .text(`${skillGroup.category}:`, { continued: true });
              const items = Array.isArray(skillGroup.items) ? skillGroup.items.join(', ') : '';
              doc.font(t.bodyFont).fillColor(t.textColor).text(items ? `  ${items}` : '');
            }
          });
          doc.moveDown(0.8);
        }

        // ── Projects ─────────────────────────────────────────────────
        if (cv.projects && cv.projects.length > 0) {
          drawSectionTitle('Projects');
          cv.projects.forEach(proj => {
            doc.fontSize(11).font(t.headerFont).fillColor(t.textColor).text(proj.title || '');
            doc.fontSize(t.bodySize).font(t.bodyFont);
            if (proj.description) doc.fillColor(t.textColor).text(proj.description, { align: 'justify' });
            if (proj.technologies && proj.technologies.length > 0) {
              doc.fillColor(t.mutedColor).text(`Technologies: ${proj.technologies.join(', ')}`);
            }
            if (proj.link) doc.fillColor(t.primaryColor).text(proj.link);
            doc.fillColor(t.textColor);
            doc.moveDown(0.5);
          });
        }

        // ── Certifications ───────────────────────────────────────────
        if (cv.certifications && cv.certifications.length > 0) {
          drawSectionTitle('Certifications');
          cv.certifications.forEach(cert => {
            doc.fontSize(11).font(t.headerFont).fillColor(t.textColor).text(cert.name || '');
            doc.fontSize(t.bodySize).font(t.bodyFont);
            if (cert.issuer) doc.fillColor(t.primaryColor).text(cert.issuer);
            if (cert.date) doc.fillColor(t.mutedColor).text(`Date: ${cert.date}`);
            doc.fillColor(t.textColor);
            doc.moveDown(0.4);
          });
          doc.moveDown(0.4);
        }

        // ── Languages ────────────────────────────────────────────────
        if (cv.languages && cv.languages.length > 0) {
          drawSectionTitle('Languages');
          cv.languages.forEach(lang => {
            const langObj = typeof lang === 'string' ? { language: lang } : lang;
            const line = langObj.proficiency
              ? `${langObj.language} (${langObj.proficiency})`
              : langObj.language;
            doc.fontSize(t.bodySize).font(t.bodyFont).fillColor(t.textColor).text(`${bullet} ${line}`);
          });
          doc.moveDown(0.8);
        }

        doc.end();
      } catch (error) {
        reject(error);
      }
    });
  }
}

export default new CVGeneratorService();
