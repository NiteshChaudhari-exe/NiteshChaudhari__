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
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-blue-600 dark:text-blue-400 mb-3">
            Projects
          </p>
          <h2 className="text-gray-900 dark:text-white mb-4">
            Work worth exploring
          </h2>
          <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto text-lg">
            Browse my public repositories and current work on GitHub.
          </p>
        </div>

        <a
          href={githubProfile}
          target="_blank"
          rel="noopener noreferrer"
          className={`group flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 p-8 sm:p-10 rounded-2xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 shadow-sm hover:shadow-xl hover:border-blue-300 dark:hover:border-blue-700 transition-all duration-300 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <div className="flex items-start gap-5">
            <span className="w-14 h-14 shrink-0 rounded-2xl bg-gray-900 dark:bg-white text-white dark:text-gray-900 flex items-center justify-center">
              <Github size={28} aria-hidden="true" />
            </span>
            <span>
              <span className="block text-xl font-semibold text-gray-900 dark:text-white mb-2">
                Explore my GitHub
              </span>
              <span className="block text-gray-600 dark:text-gray-400">
                Source code, experiments, and projects in one place.
              </span>
            </span>
          </div>
          <span className="inline-flex items-center gap-2 font-semibold text-blue-600 dark:text-blue-400 group-hover:gap-3 transition-all">
            View profile
            <ArrowUpRight size={18} aria-hidden="true" />
          </span>
        </a>
      </div>
    </div>
  );
}
