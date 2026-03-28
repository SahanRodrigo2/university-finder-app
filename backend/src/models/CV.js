import mongoose from 'mongoose';

const cvSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true,
    },
    studentProfile: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'StudentProfile',
      required: true,
    },
    templateStyle: {
      type: String,
      enum: ['modern', 'classic', 'minimal', 'creative'],
      default: 'modern',
    },
    // CV Sections
    personalInfo: {
      fullName: String,
      email: String,
      phone: String,
      location: String,
      profileImage: String, // URL to profile image
      linkedinUrl: String,
      portfolioUrl: String,
    },
    professionalSummary: {
      content: String,
      aiGenerated: Boolean,
      customized: Boolean,
    },
    experience: [
      {
        position: String,
        company: String,
        duration: {
          startDate: String,
          endDate: String,
        },
        description: String,
        aiEnhanced: Boolean,
        achievements: [String],
      },
    ],
    education: [
      {
        degree: String,
        institution: String,
        field: String,
        duration: {
          startDate: String,
          endDate: String,
        },
        gpa: String,
        achievements: [String],
      },
    ],
    skills: [
      {
        category: String,
        items: [String],
      },
    ],
    projects: [
      {
        title: String,
        description: String,
        technologies: [String],
        link: String,
        date: String,
      },
    ],
    certifications: [
      {
        name: String,
        issuer: String,
        date: String,
        credentialId: String,
        credentialUrl: String,
      },
    ],
    languages: [
      {
        language: String,
        proficiency: {
          type: String,
          enum: ['Beginner', 'Intermediate', 'Advanced', 'Fluent', 'Native'],
        },
      },
    ],
    volunteering: [
      {
        role: String,
        organization: String,
        duration: {
          startDate: String,
          endDate: String,
        },
        description: String,
      },
    ],
    // Generation metadata
    generationMethod: {
      type: String,
      enum: ['auto-generated', 'template', 'custom', 'imported'],
      default: 'auto-generated',
    },
    aiModel: {
      modelName: String,
      version: String,
      algorithm: String,
    },
    completionPercentage: {
      type: Number,
      min: 0,
      max: 100,
      default: 0,
    },
    // Versions
    versions: [
      {
        versionNumber: Number,
        createdAt: Date,
        changes: String,
      },
    ],
    currentVersion: {
      type: Number,
      default: 1,
    },
    // Status
    status: {
      type: String,
      enum: ['draft', 'completed', 'published'],
      default: 'draft',
    },
    // PDF Export
    pdfUrl: String,
    lastGeneratedAt: Date,
    // Timestamps
    createdAt: {
      type: Date,
      default: Date.now,
      index: true,
    },
    updatedAt: {
      type: Date,
      default: Date.now,
    },
  },
  { timestamps: true }
);

// Index for quick lookups
cvSchema.index({ userId: 1, createdAt: -1 });
cvSchema.index({ status: 1 });
cvSchema.index({ completionPercentage: 1 });

export const CV = mongoose.model('CV', cvSchema);
