import { useState } from 'react';
import { candidateService } from '../services/api';
import { useNavigate } from 'react-router-dom';
import { Plus, X, UserCheck, Briefcase, FileText } from 'lucide-react';

const AddCandidate = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    experience: '',
    bio: ''
  });
  const [skills, setSkills] = useState([]);
  const [skillInput, setSkillInput] = useState('');

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleAddSkill = (e) => {
    if (e.key === 'Enter' || e.type === 'click') {
      e.preventDefault();
      if (skillInput.trim() && !skills.includes(skillInput.trim())) {
        setSkills([...skills, skillInput.trim()]);
        setSkillInput('');
      }
    }
  };

  const removeSkill = (skillToRemove) => {
    setSkills(skills.filter(s => s !== skillToRemove));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (skills.length === 0) {
      setError('Please add at least one skill.');
      return;
    }
    
    setLoading(true);
    setError('');

    try {
      await candidateService.create({
        ...formData,
        experience: Number(formData.experience),
        skills
      });
      navigate('/list');
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to add candidate.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <div>
        <h1 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-indigo-400 to-purple-400 mb-2">
          Add New Candidate
        </h1>
        <p className="text-slate-400">Enter candidate details manually into the talent pool.</p>
      </div>

      <div className="glass-card p-8">
        {error && (
          <div className="bg-rose-500/10 border border-rose-500/50 text-rose-400 px-4 py-3 rounded-lg mb-6 flex items-center gap-2">
            <X size={18} /> {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-300 flex items-center gap-2">
                <UserCheck size={16} className="text-indigo-400" /> Full Name
              </label>
              <input
                type="text"
                name="name"
                required
                value={formData.name}
                onChange={handleInputChange}
                className="input-field"
                placeholder="John Doe"
              />
            </div>
            
            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-300 flex items-center gap-2">
                 Email Address
              </label>
              <input
                type="email"
                name="email"
                required
                value={formData.email}
                onChange={handleInputChange}
                className="input-field"
                placeholder="john@example.com"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-300 flex items-center gap-2">
                <Briefcase size={16} className="text-purple-400" /> Experience (Years)
              </label>
              <input
                type="number"
                name="experience"
                min="0"
                step="0.5"
                required
                value={formData.experience}
                onChange={handleInputChange}
                className="input-field"
                placeholder="e.g. 2.5"
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-300">Skills</label>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={skillInput}
                  onChange={(e) => setSkillInput(e.target.value)}
                  onKeyDown={handleAddSkill}
                  className="input-field flex-1"
                  placeholder="e.g. React, Node.js (Press Enter)"
                />
                <button 
                  type="button" 
                  onClick={handleAddSkill}
                  className="bg-indigo-600 hover:bg-indigo-500 text-white p-2 rounded-lg transition-colors"
                >
                  <Plus size={20} />
                </button>
              </div>
              <div className="flex flex-wrap gap-2 mt-2">
                {skills.map(skill => (
                  <span key={skill} className="bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 px-3 py-1 rounded-full text-sm flex items-center gap-1">
                    {skill}
                    <button type="button" onClick={() => removeSkill(skill)} className="hover:text-rose-400 focus:outline-none">
                      <X size={14} />
                    </button>
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-300 flex items-center gap-2">
              <FileText size={16} className="text-teal-400" /> Bio / Projects Summary
            </label>
            <textarea
              name="bio"
              required
              rows={4}
              value={formData.bio}
              onChange={handleInputChange}
              className="input-field resize-none"
              placeholder="Describe candidate's key projects, background, and achievements..."
            />
          </div>

          <div className="pt-4 border-t border-slate-700/50 flex justify-end">
            <button 
              type="submit" 
              disabled={loading}
              className="btn-primary w-full md:w-auto"
            >
              {loading ? (
                <>
                  <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                  Saving...
                </>
              ) : (
                'Add Candidate'
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddCandidate;
