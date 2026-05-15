import axios from 'axios';
import Candidate from '../models/Candidate.js';

export const shortlistCandidatesAI = async (req, res) => {
  try {
    const { requiredSkills, preferredSkills, minExperience, jobDescription } = req.body;
    
    if (!requiredSkills || requiredSkills.length === 0 || minExperience < 0) {
      return res.status(400).json({ message: 'Please provide required skills and valid minimum experience.' });
    }

    const candidates = await Candidate.find();
    if (candidates.length === 0) {
      return res.status(404).json({ message: 'No candidates found in database.' });
    }

    const candidatesForPrompt = candidates.map(c => ({
      id: c._id,
      name: c.name,
      skills: c.skills.join(', '),
      experience: c.experience,
      bio: c.bio
    }));

    const prompt = `
      You are an expert technical recruiter AI.
      Job Requirements:
      - Required Skills: ${requiredSkills.join(', ')}
      - Preferred Skills: ${(preferredSkills || []).join(', ')}
      - Min Experience: ${minExperience} years
      - Job Description: ${jobDescription || 'Not provided'}

      Here are the candidates:
      ${JSON.stringify(candidatesForPrompt)}

      Analyze the candidates and rank the best fit candidates for this role.
      Consider semantic matching of skills (e.g., React and React.js are the same), experience relevance, and project relevance based on bio.
      
      Return a valid JSON array of objects. Do not include any markdown or text outside the JSON array.
      Format of each object:
      {
        "id": "candidate_id_here",
        "name": "Candidate Name",
        "aiScore": Number (0-100),
        "aiExplanation": "Brief explanation of why they are a fit and what they lack",
        "interviewFocus": "Suggested topics or technical questions to focus on during interview"
      }
      Rank them in descending order of aiScore. Only return candidates with score > 40.
    `;

    const response = await axios.post(
      'https://openrouter.ai/api/v1/chat/completions',
      {
        model: 'openrouter/free',
        messages: [{ role: 'user', content: prompt }]
      },
      {
        headers: {
          'Authorization': `Bearer ${process.env.OPENROUTER_API_KEY}`,
          'Content-Type': 'application/json'
        }
      }
    );

    let content = response.data.choices[0].message.content;
    
    // Clean up potential markdown formatting in response
    content = content.replace(/```json/g, '').replace(/```/g, '').trim();
    
    const parsedData = JSON.parse(content);
    
    // Merge AI data with DB data to ensure we have all required fields for frontend
    const finalData = parsedData.map(aiResult => {
      const candidate = candidates.find(c => c._id.toString() === aiResult.id);
      return {
        ...aiResult,
        candidateDetails: candidate
      };
    });

    res.status(200).json(finalData);
  } catch (error) {
    console.error('AI Shortlist Error:', error?.response?.data || error.message);
    res.status(500).json({ message: 'Failed to process AI shortlisting', error: error.message });
  }
};

export const generateInterviewQuestions = async (req, res) => {
  try {
    const { skills, jobRole } = req.body;

    if (!skills || skills.length === 0 || !jobRole) {
      return res.status(400).json({ message: 'Skills and job role are required.' });
    }

    const prompt = `
      You are an expert technical interviewer.
      Generate interview questions for a candidate applying for the role of "${jobRole}".
      The candidate has the following skills: ${skills.join(', ')}.

      Return a JSON object with the following structure. Do not include markdown formatting.
      {
        "technicalQuestions": ["question 1", "question 2", "question 3"],
        "projectBasedQuestions": ["question 1", "question 2"],
        "scenarioBasedQuestions": ["question 1", "question 2"]
      }
    `;

    const response = await axios.post(
      'https://openrouter.ai/api/v1/chat/completions',
      {
        model: 'openrouter/free',
        messages: [{ role: 'user', content: prompt }]
      },
      {
        headers: {
          'Authorization': `Bearer ${process.env.OPENROUTER_API_KEY}`,
          'Content-Type': 'application/json'
        }
      }
    );

    let content = response.data.choices[0].message.content;
    content = content.replace(/```json/g, '').replace(/```/g, '').trim();
    
    res.status(200).json(JSON.parse(content));
  } catch (error) {
    console.error('AI Interview Generation Error:', error?.response?.data || error.message);
    res.status(500).json({ message: 'Failed to generate interview questions', error: error.message });
  }
};
