import { ArrowUpRight, Github } from 'lucide-react';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

const githubProfile = 'https://github.com/NiteshChaudhari-exe/';

export function Projects() {
  const { ref, isVisible } = useScrollAnimation(0.2);

  return (
    <div className="container mx-auto px-6">
      <div
        className="max-w-5xl mx-auto"
        ref={ref}
      >
        <div
          className={`text-center mb-12 transition-all duration-700 ease-out ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-blue-300">
            Projects
          </p>
          <h2 className="mb-4 text-white">
            Work worth exploring
          </h2>
          <p className="mx-auto max-w-2xl text-lg text-slate-300">
            Browse my public repositories and current work on GitHub.
          </p>
        </div>

        <a
          href={githubProfile}
          target="_blank"
          rel="noopener noreferrer"
          className={`group flex flex-col items-start justify-between gap-6 rounded-2xl border border-slate-700/80 bg-gradient-to-br from-slate-800 to-slate-900 p-8 shadow-xl shadow-black/20 transition-all duration-300 hover:-translate-y-1 hover:border-blue-400/50 hover:shadow-2xl hover:shadow-blue-950/20 sm:flex-row sm:p-10 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <div className="flex items-start gap-5">
            <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-500 to-indigo-600 text-white shadow-lg shadow-blue-950/40">
              <Github size={28} aria-hidden="true" />
            </span>
            <span>
              <span className="mb-2 block text-xl font-semibold text-white">
                Explore my GitHub
              </span>
              <span className="block text-slate-300">
                Source code, experiments, and projects in one place.
              </span>
            </span>
          </div>
          <span className="inline-flex items-center gap-2 font-semibold text-blue-300 transition-all group-hover:gap-3">
            View profile
            <ArrowUpRight size={18} aria-hidden="true" />
          </span>
        </a>
      </div>
    </div>
  );
}
