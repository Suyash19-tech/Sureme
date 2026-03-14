import Resume from '../models/Resume.js';

// @desc    Get user resumes
// @route   GET /api/resumes
// @access  Private
export const getUserResumes = async (req, res) => {
  try {
    const resumes = await Resume.find({ user: req.user._id }).sort({ updatedAt: -1 });
    res.json(resumes);
  } catch (error) {
    console.error('getUserResumes Error:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// @desc    Get a single resume by ID
// @route   GET /api/resumes/:id
// @access  Private
export const getResumeById = async (req, res) => {
  try {
    const resume = await Resume.findById(req.params.id);

    if (resume) {
      // Check if resume belongs to user
      if (resume.user.toString() !== req.user._id.toString()) {
        return res.status(401).json({ message: 'Not authorized' });
      }
      res.json(resume);
    } else {
      res.status(404).json({ message: 'Resume not found' });
    }
  } catch (error) {
    console.error('getResumeById Error:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// @desc    Create a new resume
// @route   POST /api/resumes
// @access  Private
export const createResume = async (req, res) => {
  try {
    const { title, resumeData } = req.body;

    const resume = new Resume({
      user: req.user._id,
      title: title || 'Untitled Resume',
      resumeData: resumeData || {},
    });

    const createdResume = await resume.save();
    res.status(201).json(createdResume);
  } catch (error) {
    console.error('createResume Error:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// @desc    Update a resume
// @route   PUT /api/resumes/:id
// @access  Private
export const updateResume = async (req, res) => {
  try {
    const { title, resumeData } = req.body;

    const resume = await Resume.findById(req.params.id);

    if (resume) {
      // Check if resume belongs to user
      if (resume.user.toString() !== req.user._id.toString()) {
        return res.status(401).json({ message: 'Not authorized' });
      }

      if (title) resume.title = title;
      if (resumeData) resume.resumeData = resumeData;

      const updatedResume = await resume.save();
      res.json(updatedResume);
    } else {
      res.status(404).json({ message: 'Resume not found' });
    }
  } catch (error) {
    console.error('updateResume Error:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// @desc    Delete a resume
// @route   DELETE /api/resumes/:id
// @access  Private
export const deleteResume = async (req, res) => {
  try {
    const resume = await Resume.findById(req.params.id);

    if (resume) {
      // Check if resume belongs to user
      if (resume.user.toString() !== req.user._id.toString()) {
        return res.status(401).json({ message: 'Not authorized' });
      }

      await resume.deleteOne();
      res.json({ message: 'Resume removed' });
    } else {
      res.status(404).json({ message: 'Resume not found' });
    }
  } catch (error) {
    console.error('deleteResume Error:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};
