import mongoose from 'mongoose';

/**
 * DegreeProgram collection
 * Each document represents a university degree program.
 * The rule-based engine uses this to match students to suitable programs
 * based on their A/L stream, Z-score, and subjects.
 */
const degreeProgramSchema = new mongoose.Schema(
  {
    // Name of the degree program (e.g. "Computer Science")
    programName: {
      type: String,
      required: true,
      trim: true,
    },
    // Which A/L streams qualify for this program
    // (e.g. ["Physical Science", "ICT"])
    relatedStreams: {
      type: [String],
      default: [],
    },
    // Minimum Z-score the student must have to qualify
    minimumZScore: {
      type: Number,
      min: 0,
      max: 2.0,
      default: 0,
    },
    // A/L subjects the student must have at least one of
    // (empty array means no subject restriction)
    requiredSubjects: {
      type: [String],
      default: [],
    },
    // Careers this degree typically leads to
    relatedCareers: {
      type: [String],
      default: [],
    },
    // Full formal degree title shown to students
    fullTitle: {
      type: String,
      default: '',
    },
    // Duration in years
    duration: {
      type: Number,
      default: 4,
    },
    // Short description of the program
    description: {
      type: String,
      default: '',
    },
    // Key skills the student will gain
    skills: {
      type: [String],
      default: [],
    },
  },
  { timestamps: true }
);

degreeProgramSchema.index({ programName: 1 });
degreeProgramSchema.index({ relatedStreams: 1 });

export const DegreeProgram = mongoose.model('DegreeProgram', degreeProgramSchema);
