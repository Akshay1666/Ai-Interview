import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { useRef, useState } from 'react';
import toast from 'react-hot-toast';
import { FiBarChart2, FiCheckCircle, FiFileText, FiLogOut, FiPlayCircle, FiUpload } from 'react-icons/fi';
import { useNavigate } from 'react-router-dom';
import { Button } from '../../components/ui/Button.jsx';
import { useAuth } from '../../hooks/useAuth.js';
import { logoutUser } from '../../services/authService.js';
import { createInterview, getInterviews, submitInterviewAnswer } from '../../services/interviewService.js';

export function DashboardPage() {
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const fileInput = useRef(null);
  const { user, refetchUser } = useAuth();
  const [role, setRole] = useState('');
  const [resumeText, setResumeText] = useState('');
  const [activeInterview, setActiveInterview] = useState(null);
  const [answer, setAnswer] = useState('');
  const [lastFeedback, setLastFeedback] = useState(null);
  const { data: interviews = [] } = useQuery({ queryKey: ['interviews'], queryFn: getInterviews });

  const logoutMutation = useMutation({
    mutationFn: logoutUser,
    onSuccess: async () => { await refetchUser(); navigate('/', { replace: true }); },
  });
  const startMutation = useMutation({
    mutationFn: createInterview,
    onSuccess: (interview) => {
      setActiveInterview(interview);
      setAnswer('');
      setLastFeedback(null);
      queryClient.invalidateQueries({ queryKey: ['interviews'] });
      toast.success('Your AI interview is ready.');
    },
    onError: (error) => toast.error(error.message),
  });
  const answerMutation = useMutation({
    mutationFn: submitInterviewAnswer,
    onSuccess: ({ interview, evaluation }) => {
      setActiveInterview(interview);
      setAnswer('');
      setLastFeedback(evaluation);
      queryClient.invalidateQueries({ queryKey: ['interviews'] });
      if (interview.status === 'completed') toast.success(`Interview complete: ${interview.overallScore}/100`);
    },
    onError: (error) => toast.error(error.message),
  });

  const completed = interviews.filter((item) => item.status === 'completed');
  const average = completed.length ? Math.round(completed.reduce((sum, item) => sum + (item.overallScore ?? 0), 0) / completed.length) : '--';
  const currentQuestion = activeInterview?.questions[activeInterview.currentQuestion];

  function loadTextResume(event) {
    const file = event.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith('text/') && !file.name.endsWith('.txt')) {
      toast.error('For now, upload a .txt resume or paste the text below.');
      return;
    }
    const reader = new FileReader();
    reader.onload = () => setResumeText(String(reader.result ?? ''));
    reader.readAsText(file);
  }

  return (
    <main className="min-h-screen bg-surface-900 text-white">
      <header className="border-b border-white/10 bg-surface-800/80 px-6 py-4 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between">
          <div><p className="text-sm text-slate-400">AI mock interview</p><h1 className="text-2xl font-bold">Welcome, {user?.name}</h1></div>
          <Button variant="secondary" onClick={() => logoutMutation.mutate()}><FiLogOut /> Logout</Button>
        </div>
      </header>

      <section className="mx-auto max-w-6xl px-6 py-10">
        <div className="grid gap-5 md:grid-cols-3">
          {[["Mock interviews", interviews.length, FiPlayCircle], ["Average score", average, FiBarChart2], ["Completed", completed.length, FiCheckCircle]].map(([label, value, Icon]) => (
            <article key={label} className="rounded-lg border border-white/10 bg-white/[0.07] p-5"><Icon className="h-6 w-6 text-brand-100" /><p className="mt-3 text-sm text-slate-400">{label}</p><p className="mt-1 text-3xl font-black">{value}</p></article>
          ))}
        </div>

        {!activeInterview && (
          <section className="mt-8 rounded-lg border border-white/10 bg-white/[0.07] p-6">
            <p className="text-sm font-semibold uppercase tracking-[0.24em] text-brand-100">Start practice</p>
            <h2 className="mt-2 text-2xl font-bold">Let AI interview you from your resume.</h2>
            <p className="mt-2 text-slate-300">Paste your resume and the role you want. AI creates five tailored questions, evaluates each answer, and gives feedback.</p>
            <div className="mt-6 grid gap-5 md:grid-cols-3">
              <label className="md:col-span-1"><span className="text-sm font-medium text-slate-200">Target role</span><input value={role} onChange={(event) => setRole(event.target.value)} placeholder="e.g. MERN developer" className="mt-2 h-12 w-full rounded-lg border border-white/10 bg-surface-800 px-4 outline-none focus:border-brand-500" /></label>
              <div className="md:col-span-2"><input ref={fileInput} className="hidden" type="file" accept=".txt,text/plain" onChange={loadTextResume} /><Button variant="secondary" type="button" onClick={() => fileInput.current?.click()}><FiUpload /> Upload .txt resume</Button><span className="ml-3 text-sm text-slate-400">or paste it below</span></div>
            </div>
            <textarea value={resumeText} onChange={(event) => setResumeText(event.target.value)} className="mt-5 min-h-56 w-full rounded-lg border border-white/10 bg-surface-800 p-4 outline-none focus:border-brand-500" placeholder="Paste your resume text here: education, skills, projects, internships, achievements..." />
            <Button className="mt-5" disabled={startMutation.isPending} onClick={() => startMutation.mutate({ role, resumeText })}><FiPlayCircle /> {startMutation.isPending ? 'Preparing questions...' : 'Start AI interview'}</Button>
          </section>
        )}

        {activeInterview && currentQuestion && (
          <section className="mt-8 rounded-lg border border-brand-500/30 bg-white/[0.07] p-6">
            <div className="flex items-center justify-between text-sm"><span className="font-semibold text-brand-100">{currentQuestion.focus}</span><span className="text-slate-400">Question {activeInterview.currentQuestion + 1} of {activeInterview.questions.length}</span></div>
            <div className="mt-4 h-2 overflow-hidden rounded bg-surface-800"><div className="h-full bg-brand-500" style={{ width: `${((activeInterview.currentQuestion + 1) / activeInterview.questions.length) * 100}%` }} /></div>
            {lastFeedback && <div className="mt-5 rounded-lg border border-brand-400/30 bg-brand-500/10 p-4"><p className="font-semibold">Previous answer: {lastFeedback.score}/100</p><p className="mt-1 text-sm text-slate-200">{lastFeedback.feedback}</p></div>}
            <h2 className="mt-6 text-2xl font-bold">{currentQuestion.question}</h2>
            <textarea value={answer} onChange={(event) => setAnswer(event.target.value)} className="mt-5 min-h-40 w-full rounded-lg border border-white/10 bg-surface-800 p-4 outline-none focus:border-brand-500" placeholder="Type your answer as if you were speaking to the interviewer..." />
            <Button className="mt-4" disabled={answerMutation.isPending} onClick={() => answerMutation.mutate({ id: activeInterview._id, answer })}>{answerMutation.isPending ? 'AI is reviewing...' : 'Submit answer & continue'}</Button>
          </section>
        )}

        {activeInterview?.status === 'completed' && (
          <section className="mt-8 rounded-lg border border-emerald-400/30 bg-emerald-500/10 p-6"><p className="text-sm font-semibold uppercase tracking-[0.24em] text-emerald-200">Interview complete</p><h2 className="mt-2 text-3xl font-black">Overall score: {activeInterview.overallScore}/100</h2><p className="mt-3 text-slate-200">{activeInterview.overallFeedback}</p><Button className="mt-5" onClick={() => { setActiveInterview(null); setLastFeedback(null); }}>Practice another interview</Button></section>
        )}

        <section className="mt-8 rounded-lg border border-white/10 bg-white/[0.05] p-5"><FiFileText className="inline text-brand-100" /> <span className="ml-2 text-sm text-slate-300">Your resume text is used only to tailor this interview and is saved with your private interview history.</span></section>
      </section>
    </main>
  );
}
