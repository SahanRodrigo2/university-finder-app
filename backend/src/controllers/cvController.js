import CVGeneratorService from '../services/CVGeneratorService.js';

export const cvController = {
  /**
   * Generate CV from student profile
   * POST /api/v1/cv/generate
   */
  generateCV: async (req, res) => {
    try {
      const { studentProfileId, templateStyle = 'modern' } = req.body;
      const userId = req.user.userId;

      if (!studentProfileId) {
        return res.status(400).json({
          success: false,
          error: 'Student profile ID is required',
        });
      }

      const cv = await CVGeneratorService.generateCVFromProfile(userId, studentProfileId, templateStyle);

      return res.status(201).json({
        success: true,
        data: cv,
        message: 'CV generated successfully',
      });
    } catch (error) {
      console.error('Error generating CV:', error);
      return res.status(500).json({
        success: false,
        error: error.message || 'Failed to generate CV',
      });
    }
  },

  /**
   * Generate CV from custom form data
   * POST /api/v1/cv/generate-from-data
   */
  generateCVFromData: async (req, res) => {
    try {
      const { studentProfileId, templateStyle = 'modern', ...cvData } = req.body;
      const userId = req.user.userId;

      if (!studentProfileId) {
        return res.status(400).json({
          success: false,
          error: 'Student profile ID is required',
        });
      }

      const cv = await CVGeneratorService.generateCVFromCustomData(userId, studentProfileId, cvData, templateStyle);

      return res.status(201).json({
        success: true,
        data: cv,
        message: 'CV generated successfully from custom data',
      });
    } catch (error) {
      console.error('Error generating CV from data:', error);
      return res.status(500).json({
        success: false,
        error: error.message || 'Failed to generate CV',
      });
    }
  },

  /**
   * Get user's CVs
   * GET /api/v1/cv
   */
  getUserCVs: async (req, res) => {
    try {
      const userId = req.user.userId;

      const cvs = await CVGeneratorService.getUserCVs(userId);

      return res.status(200).json({
        success: true,
        data: cvs,
        total: cvs.length,
      });
    } catch (error) {
      console.error('Error fetching CVs:', error);
      return res.status(500).json({
        success: false,
        error: error.message || 'Failed to fetch CVs',
      });
    }
  },

  /**
   * Get specific CV
   * GET /api/v1/cv/:cvId
   */
  getCVById: async (req, res) => {
    try {
      const { cvId } = req.params;

      const cv = await CVGeneratorService.getCVById(cvId);

      if (!cv) {
        return res.status(404).json({
          success: false,
          error: 'CV not found',
        });
      }

      return res.status(200).json({
        success: true,
        data: cv,
      });
    } catch (error) {
      console.error('Error fetching CV:', error);
      return res.status(500).json({
        success: false,
        error: error.message || 'Failed to fetch CV',
      });
    }
  },

  /**
   * Update CV section
   * PUT /api/v1/cv/:cvId/section/:sectionName
   */
  updateCVSection: async (req, res) => {
    try {
      const { cvId, sectionName } = req.params;
      const data = req.body;

      if (!sectionName) {
        return res.status(400).json({
          success: false,
          error: 'Section name is required',
        });
      }

      const updatedCV = await CVGeneratorService.updateCVSection(cvId, sectionName, data);

      return res.status(200).json({
        success: true,
        data: updatedCV,
        message: `Section "${sectionName}" updated successfully`,
      });
    } catch (error) {
      console.error('Error updating CV section:', error);
      return res.status(500).json({
        success: false,
        error: error.message || 'Failed to update CV section',
      });
    }
  },

  /**
   * Enhance text with AI
   * POST /api/v1/cv/enhance-text
   */
  enhanceText: async (req, res) => {
    try {
      const { text, context = 'professional' } = req.body;

      if (!text) {
        return res.status(400).json({
          success: false,
          error: 'Text is required',
        });
      }

      const enhanced = await CVGeneratorService.enhanceTextWithAI(text, context);

      return res.status(200).json({
        success: true,
        data: {
          original: text,
          enhanced,
          context,
        },
      });
    } catch (error) {
      console.error('Error enhancing text:', error);
      return res.status(500).json({
        success: false,
        error: error.message || 'Failed to enhance text',
      });
    }
  },

  /**
   * Delete CV
   * DELETE /api/v1/cv/:cvId
   */
  deleteCV: async (req, res) => {
    try {
      const { cvId } = req.params;

      const result = await CVGeneratorService.deleteCV(cvId);

      return res.status(200).json({
        success: true,
        data: result,
        message: 'CV deleted successfully',
      });
    } catch (error) {
      console.error('Error deleting CV:', error);
      return res.status(500).json({
        success: false,
        error: error.message || 'Failed to delete CV',
      });
    }
  },

  /**
   * Update CV status
   * PATCH /api/v1/cv/:cvId/status
   */
  updateCVStatus: async (req, res) => {
    try {
      const { cvId } = req.params;
      const { status } = req.body;

      if (!['draft', 'completed', 'published'].includes(status)) {
        return res.status(400).json({
          success: false,
          error: 'Invalid status. Must be draft, completed, or published',
        });
      }

      const cv = await CVGeneratorService.getCVById(cvId);
      if (!cv) {
        return res.status(404).json({
          success: false,
          error: 'CV not found',
        });
      }

      const updatedCV = await CVGeneratorService.updateCVSection(cvId, 'status', { status });

      return res.status(200).json({
        success: true,
        data: updatedCV,
        message: `CV status updated to "${status}"`,
      });
    } catch (error) {
      console.error('Error updating CV status:', error);
      return res.status(500).json({
        success: false,
        error: error.message || 'Failed to update CV status',
      });
    }
  },

  /**
   * Download CV as PDF
   * GET /api/v1/cv/:cvId/pdf
   */
  downloadCVPDF: async (req, res) => {
    try {
      const { cvId } = req.params;
      const userId = req.user.userId;

      const cv = await CVGeneratorService.getCVById(cvId);
      
      if (!cv) {
        return res.status(404).json({
          success: false,
          error: 'CV not found',
        });
      }

      if (cv.userId.toString() !== userId) {
        return res.status(403).json({
          success: false,
          error: 'Unauthorized to access this CV',
        });
      }

      // Generate PDF content (returns a Promise via pdfkit)
      const pdfContent = await CVGeneratorService.generatePDFContent(cv);

      // Set PDF response headers
      res.setHeader('Content-Type', 'application/pdf');
      res.setHeader('Content-Disposition', `attachment; filename="CV_${cvId}.pdf"`);
      
      // Send PDF
      res.send(pdfContent);
    } catch (error) {
      console.error('Error downloading CV PDF:', error);
      return res.status(500).json({
        success: false,
        error: error.message || 'Failed to download CV PDF',
      });
    }
  },
};
