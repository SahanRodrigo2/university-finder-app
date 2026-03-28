import mongoose from 'mongoose';

/**
 * RuleCertification collection
 *
 * Stores certification courses used by the RULE-BASED recommendation engine.
 * Each document represents one online course that students can take to improve
 * their skills and advance their chosen career path.
 *
 * This is intentionally simpler than the existing CertificationCourse model —
 * it is designed to be easy to seed, query, and match against student profiles.
 */
const ruleCertificationSchema = new mongoose.Schema(
  {
    // ── Course identity ──────────────────────────────────────────────────────
    courseTitle: {
      type: String,
      required: true,
      trim: true,
    },

    // Platform where the course lives (e.g. Coursera, Udemy)
    platform: {
      type: String,
      required: true,
      enum: [
        'Coursera',
        'Udemy',
        'edX',
        'LinkedIn Learning',
        'Google',
        'Microsoft',
        'Cisco',
        'CompTIA',
        'Other',
      ],
    },

    // Organisation offering the course (e.g. "Google", "IBM", "Meta")
    provider: {
      type: String,
      required: true,
    },

    // ── Classification ───────────────────────────────────────────────────────

    /**
     * High-level category used to match career interests.
     * Keep in sync with the CAREER_INTERESTS list on the student profile form.
     */
    category: {
      type: String,
      required: true,
      enum: [
        'Technology',
        'Data Science',
        'Business',
        'Finance',
        'Marketing',
        'Healthcare',
        'Design',
        'Project Management',
        'Soft Skills',
        'Networking',
        'Cybersecurity',
        'Cloud Computing',
        'Other',
      ],
    },

    /**
     * Whether this course teaches hard (Technical) or soft skills.
     * Used to split results into two tabs on the frontend.
     */
    skillType: {
      type: String,
      required: true,
      enum: ['Technical', 'Soft Skills'],
    },

    /**
     * Plain list of skill names this course teaches.
     * e.g. ['Python', 'Data Analysis', 'SQL']
     * These are matched against the student's skill gaps.
     */
    skillsCovered: {
      type: [String],
      default: [],
    },

    // ── Logistics ────────────────────────────────────────────────────────────

    // Difficulty level of the course
    level: {
      type: String,
      enum: ['Beginner', 'Intermediate', 'Advanced'],
      default: 'Beginner',
    },

    // Human-readable time estimate, e.g. "4 weeks", "20 hours", "3 months"
    duration: {
      type: String,
      default: '',
    },

    // Set to true if the course can be completed for free
    isFree: {
      type: Boolean,
      default: false,
    },

    // Approximate price in USD (0 if free)
    price: {
      type: Number,
      default: 0,
    },

    // Direct link to the course enrolment page
    url: {
      type: String,
      default: '',
    },

    // Short summary shown on the recommendation card
    description: {
      type: String,
      default: '',
    },

    // ── Matching metadata ────────────────────────────────────────────────────

    /**
     * Career names (from CareerPath collection) this course directly helps.
     * e.g. ['Software Engineer', 'Data Analyst']
     * Used to give bonus score when the course aligns with a student's top career.
     */
    relatedCareers: {
      type: [String],
      default: [],
    },

    /**
     * A/L streams whose students are most likely to benefit from this course.
     * e.g. ['Physical Science', 'ICT']
     * An empty array means the course is relevant to ALL streams.
     */
    relatedStreams: {
      type: [String],
      default: [],
    },
  },
  { timestamps: true }
);

// Indexes speed up the most frequent queries used by the recommendation engine
ruleCertificationSchema.index({ skillType: 1 });
ruleCertificationSchema.index({ category: 1 });
ruleCertificationSchema.index({ skillsCovered: 1 });
ruleCertificationSchema.index({ relatedCareers: 1 });
ruleCertificationSchema.index({ relatedStreams: 1 });

export const RuleCertification = mongoose.model('RuleCertification', ruleCertificationSchema);
