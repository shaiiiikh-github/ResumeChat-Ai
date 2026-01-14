export default function Header() {
  return (
    <div className="mb-6 flex items-center justify-between">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">
          ResumeChat AI
        </h1>
        <p className="text-sm text-gray-400">
          Talk to your resume like an interviewer
        </p>
      </div>

      <span className="text-xs px-3 py-1 rounded-full bg-indigo-500/10 text-indigo-400 border border-indigo-400/20">
        UI Preview
      </span>
    </div>
  );
}
