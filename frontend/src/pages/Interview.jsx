import { useRef, useState } from 'react';
import {
  AlertCircle,
  Code2,
  Download,
  FileText,
  Loader2,
  Upload,
  Users,
} from 'lucide-react';
import axios from 'axios';
import { downloadInterview, toBase64 } from '../utils';
import QuestionCard from './QuestionCard';

const Interview = () => {
  const [mode, setMode] = useState('manual');
  const [round, setRound] = useState('hr');
  const [skills, setSkills] = useState('');
  const [experience, setExperience] = useState('');
  const [file, setFile] = useState(null);
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const fileRef = useRef(null);

  const uri = import.meta.env.VITE_BACKEND_URI;

  function handleFileChange(f) {
    if (f.type !== 'application/pdf')
      return setError('Please upload a pdf file.');
    if (f.size > 5 * 1024 * 1024)
      return setError('File size should be less than 5MB');

    setError('');
    setFile(f);
  }

  async function handleSubmit() {
    setError('');
    setResult(null);

    if (mode === 'manual' && (!skills.length || !experience.trim())) {
      return setError('Please add at least one skill and your experience.');
    }

    if (mode === 'resume' && !file) {
      return setError('Please upload your resume PDF.');
    }

    setLoading(true);
    try {
      let payload = { mode, round };
      if (mode === 'manual') {
        payload.skills = skills;
        payload.experience = experience;
      } else {
        payload.pdfBase64 = await toBase64(file);
      }

      const { data } = await axios.post(
        `${uri}/api/ai/interviewprep`,
        payload,
        {
          withCredentials: true,
        },
      );

      setResult(data);
    } catch (error) {
      setError(
        error?.response?.data?.message || 'Failed to  generate questions.',
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="bg-page min-h-screen pt-20 px-4 md:px-8 pb-12">
      <div className="max-w-3xl mx-auto flex flex-col gap-4">
        {' '}
        <div className="glass-card p-1.5 flex gap-1.5">
          {['manual', 'resume'].map((m) => (
            <button
              key={m}
              onClick={() => {
                setMode(m);
                setResult(null);
                setError('');
              }}
              className={`flex-1 py-2.5 rounded-xl text-sm font-semibold transition-all duration-200 capitalize ${mode === m ? 'btn-primary' : 'text-white/40 hover:text-white/70'}`}
            >
              {m === 'manual' ? 'Enter Skills Manually' : 'Upload Resume'}
            </button>
          ))}
        </div>
        <div className="glass-card p-1.5 flex gap-1.5">
          {[
            { key: 'hr', label: 'HR Round', Icon: Users },
            { key: 'technical', label: 'Technical Round', Icon: Code2 },
          ].map(({ key, label, Icon }) => (
            <button
              key={key}
              onClick={() => {
                setRound(key);
                setResult(null);
              }}
              className={`flex-1 py-2.5 rounded-xl text-sm font-semibold flex items-center justify-center gap-2 transition-all duration-200 ${round === key ? 'btn-primary' : 'text-white/40 hover:text-white/70'}`}
            >
              <Icon size={14} />
              {label}
            </button>
          ))}
        </div>
        {mode === 'manual' && (
          <div className="glass-card p-6 flex flex-col gap-5">
            <div className="flex flex-col gap-2">
              <label className="text-sm text-white/30 uppercase tracking-widest">
                Your Skills
              </label>
              <input
                value={skills}
                onChange={(e) => setSkills(e.target.value)}
                placeholder="e.g. React, Express, MongoDB..."
                className="flex-1 bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white placeholder-white/25 outline-none focus:border-indigo-500/50 transition-colors"
              />
            </div>

            <div className="flex flex-col gap-2">
              <label className="text-xs text-white/30 uppercase tracking-widest">
                Experience & Background
              </label>
              <textarea
                value={experience}
                onChange={(e) => setExperience(e.target.value)}
                rows={4}
                placeholder="e.g. 2Years of frontend development, worked on e-commerce projects, familier with agile teams..."
                className="flex-1 bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white placeholder-white/25 outline-none focus:border-indigo-500/50 transition-colors"
              />
            </div>
          </div>
        )}
        {mode === 'resume' && (
          <div
            onDragOver={(e) => e.preventDefault()}
            onDrop={(e) => {
              e.preventDefault();
              const f = e.dataTransfer.files[0];
              if (f) handleFileChange(f);
            }}
            onClick={() => fileRef.current?.click()}
            className="glass-card border-dashed border-white/15 flex flex-col items-center justify-center gap-3 py-10 cursor-pointer hover:border-indigo-500/40 hover:bg-white/2 transition-all duration-300 group"
          >
            <div className="w-14 h-14 rounded-2xl bg-indigo-500/10 border-dashed border-indigo-500/20 flex items-center justify-center group-hover:scale-105 transition-transform">
              {file ? (
                <FileText size={22} className="text-emerald-400" />
              ) : (
                <Upload size={32} className="text-indigo-400" />
              )}
            </div>
            <div className="text-center">
              <p className="font-semibold text-white/80">
                {file ? file.name : 'Drop your resume here'}
              </p>
              <p className="text-white/35 text-sm mt-0.5">
                or click to browse • PDF only • max 5MB
              </p>
            </div>
            <input
              type="file"
              ref={fileRef}
              accept=".pdf"
              className="hidden"
              onChange={(e) => {
                const f = e.target.files?.[0];
                if (f) handleFileChange(f);
                e.target.value = '';
              }}
            />
          </div>
        )}
        {error && (
          <p className="text-red-400 text-sm flex items-center gap-1.5">
            <AlertCircle size={14} />
            {error}
          </p>
        )}
        {!loading && (
          <button
            onClick={handleSubmit}
            className="btn-primary py-3.5 rounded-xl text-sm font-semibold flex items-center justify-center gap-2"
          >
            <Code2 size={16} /> Getting Interview Questions
          </button>
        )}
        {loading && (
          <div className="flex flex-col items-center justify-center py-20  gap-4">
            <Loader2 size={36} className="text-indigo-400 animate-spin" />
            <p className="text-white/40 text-sm">Get Interview Questions...</p>
          </div>
        )}
        {result && !loading && (
          <div className="flex flex-col gap-4">
            <div className="glass-card p-5 flex items-center justify-between flex-wrap gap-3">
              <div>
                <p className="font-semibold text-white">{result.role}</p>
                <p className="text-white/40 text-sm mt-0.5">
                  {result.round === 'hr' ? 'HR Round' : 'Technical Round'} •{' '}
                  {result.questions.length} questions
                </p>
              </div>
              <button
                onClick={() => downloadInterview(result)}
                className="feature-pill gap-2 cursor-pointer hover:boredr-white/20 transition-colors"
              >
                <Download size={11} />
                Download PDF
              </button>
            </div>

            {result.questions.map((q) => (
              <QuestionCard key={q.id} q={q} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Interview;
