import Candidate from '../models/Candidate.js';

export const createCandidate = async (req, res) => {
  try {
    const { name, email, skills, experience, bio } = req.body;
    
    // Simple validation
    if (!name || !email || !skills || skills.length === 0 || experience < 0 || !bio) {
      return res.status(400).json({ message: 'Please provide all required fields correctly.' });
    }

    const candidate = new Candidate({
      name,
      email,
      skills,
      experience,
      bio
    });

    await candidate.save();
    res.status(201).json(candidate);
  } catch (error) {
    if (error.code === 11000) {
      return res.status(400).json({ message: 'Email already exists.' });
    }
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

export const getCandidates = async (req, res) => {
  try {
    const candidates = await Candidate.find().sort({ createdAt: -1 });
    res.status(200).json(candidates);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

export const updateCandidate = async (req, res) => {
  try {
    const { id } = req.params;
    const candidate = await Candidate.findByIdAndUpdate(id, req.body, { new: true });
    if (!candidate) return res.status(404).json({ message: 'Candidate not found.' });
    res.status(200).json(candidate);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

export const deleteCandidate = async (req, res) => {
  try {
    const { id } = req.params;
    const candidate = await Candidate.findByIdAndDelete(id);
    if (!candidate) return res.status(404).json({ message: 'Candidate not found.' });
    res.status(200).json({ message: 'Candidate deleted successfully.' });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

export const matchCandidates = async (req, res) => {
  try {
    const { requiredSkills, preferredSkills, minExperience } = req.body;
    
    if (!requiredSkills || requiredSkills.length === 0 || minExperience < 0) {
      return res.status(400).json({ message: 'Please provide required skills and valid minimum experience.' });
    }

    const candidates = await Candidate.find();
    
    const matchedCandidates = candidates.map(candidate => {
      // Convert to lowercase for case-insensitive matching
      const candidateSkills = candidate.skills.map(s => s.toLowerCase());
      const reqSkills = requiredSkills.map(s => s.toLowerCase());
      const prefSkills = (preferredSkills || []).map(s => s.toLowerCase());
      
      let matchedRequiredCount = 0;
      let matchedMatchedSkills = [];
      
      reqSkills.forEach(reqSkill => {
        if (candidateSkills.includes(reqSkill)) {
          matchedRequiredCount++;
          matchedMatchedSkills.push(reqSkill);
        }
      });
      
      let matchedPrefCount = 0;
      prefSkills.forEach(prefSkill => {
        if (candidateSkills.includes(prefSkill)) {
          matchedPrefCount++;
          matchedMatchedSkills.push(prefSkill);
        }
      });

      // Calculate percentage for required skills
      let matchPercentage = (matchedRequiredCount / reqSkills.length) * 100;
      
      // Bonus for preferred skills (up to 20 extra points)
      if (prefSkills.length > 0) {
        matchPercentage += (matchedPrefCount / prefSkills.length) * 20;
      }
      
      // Experience check
      if (candidate.experience < minExperience) {
        matchPercentage -= 30; // Penalize for lacking experience
      }
      
      // Cap at 100% and floor at 0%
      let matchScore = Math.min(Math.max(Math.round(matchPercentage), 0), 100);
      
      let ranking = "Low Match";
      if (matchScore >= 80) ranking = "High Match";
      else if (matchScore >= 50) ranking = "Medium Match";

      return {
        _id: candidate._id,
        name: candidate.name,
        email: candidate.email,
        experience: candidate.experience,
        skills: candidate.skills,
        matchScore,
        matchedSkills: [...new Set(matchedMatchedSkills)],
        ranking,
        saved: candidate.saved
      };
    });

    // Sort by match score descending
    matchedCandidates.sort((a, b) => b.matchScore - a.matchScore);

    res.status(200).json(matchedCandidates);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

export const saveCandidate = async (req, res) => {
  try {
    const { id } = req.params;
    const candidate = await Candidate.findById(id);
    if (!candidate) return res.status(404).json({ message: 'Candidate not found.' });
    
    candidate.saved = !candidate.saved; // toggle saved status
    await candidate.save();
    
    res.status(200).json(candidate);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

export const getSavedCandidates = async (req, res) => {
  try {
    const savedCandidates = await Candidate.find({ saved: true }).sort({ createdAt: -1 });
    res.status(200).json(savedCandidates);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};
