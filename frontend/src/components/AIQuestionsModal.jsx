import { useState } from 'react';
import { aiService } from '../services/api';
import { X, MessageSquare, Loader2, Code, Layout, Layers } from 'lucide-react';

const AIQuestionsModal = ({ isOpen, onClose, skills, role }) => {
  const [loading, setLoading] = useState(false);
  const [questions, setQuestions] = useState(null);

  const generateQuestions = async () => {
    if (!skills || skills.length === 0) return;
    setLoading(true);
    try {
      const res = await aiService.generateQuestions({ skills, jobRole: role || 'Software Engineer' });
      setQuestions(res.data);
    } catch (error) {
      console.error('Error generating questions', error);
      alert('Failed to generate AI questions');
    } finally {
      setLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/80 backdrop-blur-sm">
      <div className="glass-card w-full max-w-2xl max-h-[90vh] overflow-hidden flex flex-col border border-indigo-500/30 shadow-[0_0_50px_rgba(99,102,241,0.15)]">
        <div className="p-4 border-b border-slate-700/50 flex justify-between items-center bg-slate-800/50">
          <h2 className="text-xl font-bold text-slate-100 flex items-center gap-2">
            <MessageSquare size={20} className="text-indigo-400" />
            AI Interview Questions Generator
          </h2>
          <button onClick={onClose} className="text-slate-400 hover:text-white transition-colors">
            <X size={24} />
          </button>
        </div>

        <div className="p-6 overflow-y-auto flex-1 custom-scrollbar">
          {!questions && !loading && (
            <div className="text-center py-10">
              <div className="w-16 h-16 bg-indigo-500/10 rounded-full flex items-center justify-center mx-auto mb-4 text-indigo-400">
                <MessageSquare size={32} />
              </div>
              <h3 className="text-lg font-medium text-slate-200 mb-2">Generate tailored questions</h3>
              <p className="text-slate-400 mb-6 max-w-md mx-auto">
                Our AI will analyze the candidate's skills ({skills?.join(', ')}) and generate specific interview questions for the {role} role.
              </p>
              <button onClick={generateQuestions} className="btn-primary mx-auto">
                Generate Questions Now
              </button>
            </div>
          )}

          {loading && (
            <div className="flex flex-col items-center justify-center py-20 space-y-4">
              <Loader2 size={40} className="text-indigo-500 animate-spin" />
              <p className="text-slate-400 animate-pulse">AI is crafting the perfect questions...</p>
            </div>
          )}

          {questions && !loading && (
            <div className="space-y-6">
              <div className="bg-slate-800/50 border border-slate-700 rounded-lg p-5">
                <h3 className="font-semibold text-indigo-300 flex items-center gap-2 mb-4">
                  <Code size={18} /> Technical Questions
                </h3>
                <ul className="space-y-3">
                  {questions.technicalQuestions?.map((q, i) => (
                    <li key={i} className="flex gap-3 text-slate-300 text-sm">
                      <span className="text-indigo-500 font-bold">{i + 1}.</span> {q}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-slate-800/50 border border-slate-700 rounded-lg p-5">
                <h3 className="font-semibold text-purple-300 flex items-center gap-2 mb-4">
                  <Layout size={18} /> Project-Based Questions
                </h3>
                <ul className="space-y-3">
                  {questions.projectBasedQuestions?.map((q, i) => (
                    <li key={i} className="flex gap-3 text-slate-300 text-sm">
                      <span className="text-purple-500 font-bold">{i + 1}.</span> {q}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-slate-800/50 border border-slate-700 rounded-lg p-5">
                <h3 className="font-semibold text-teal-300 flex items-center gap-2 mb-4">
                  <Layers size={18} /> Scenario-Based Questions
                </h3>
                <ul className="space-y-3">
                  {questions.scenarioBasedQuestions?.map((q, i) => (
                    <li key={i} className="flex gap-3 text-slate-300 text-sm">
                      <span className="text-teal-500 font-bold">{i + 1}.</span> {q}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AIQuestionsModal;
