import { Routes, Route } from 'react-router-dom';
import Layout from './layouts/Layout';
import Dashboard from './pages/Dashboard';
import AddCandidate from './pages/AddCandidate';
import CandidateList from './pages/CandidateList';
import JobMatching from './pages/JobMatching';
import AIShortlisting from './pages/AIShortlisting';
import SavedCandidates from './pages/SavedCandidates';

function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Dashboard />} />
        <Route path="add" element={<AddCandidate />} />
        <Route path="list" element={<CandidateList />} />
        <Route path="match" element={<JobMatching />} />
        <Route path="ai-shortlist" element={<AIShortlisting />} />
        <Route path="saved" element={<SavedCandidates />} />
      </Route>
    </Routes>
  );
}

export default App;
