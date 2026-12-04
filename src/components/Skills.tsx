import { Code, Palette, Smartphone, Database, Globe, Zap } from 'lucide-react';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

const skills = [
  {
    icon: Code,
    title: 'Frontend Development',
    description: 'Building responsive interfaces with modern frontend tools',
    technologies: ['React', 'TypeScript', 'Tailwind CSS', 'Next.js'],
  },
  {
    icon: Database,
    title: 'Backend Development',
    description: 'Building robust APIs and server-side applications',
    technologies: ['Node.js', 'PostgreSQL', 'MongoDB', 'REST APIs'],
  },
  {
    icon: Smartphone,
    title: 'Responsive Design',
    description: 'Creating seamless experiences across all devices',
    technologies: ['Mobile-First', 'Flexbox', 'Grid', 'Accessibility'],
  },
  {
    icon: Palette,
    title: 'UI/UX Design',
    description: 'Designing intuitive and beautiful user interfaces',
    technologies: ['Figma', 'Adobe XD', 'Design Systems', 'Prototyping'],
  },
  {
    icon: Globe,
    title: 'Web Performance',
    description: 'Optimizing for speed and user experience',
    technologies: ['SEO', 'Core Web Vitals', 'Lazy Loading', 'Caching'],
  },
  {
    icon: Zap,
    title: 'Modern Tools',
    description: 'Leveraging the latest development tools',
    technologies: ['Git', 'Docker', 'CI/CD', 'Testing'],
  },
];

export function Skills() {
  const { ref, isVisible } = useScrollAnimation(0.2);

  return (
    <>
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto" ref={ref}>
          <h2 className={`mb-4 text-center text-white transition-all duration-1000 ease-out ${isVisible ? 'opacity-100 translate-y-0 scale-100' : 'opacity-0 translate-y-16 scale-95'}`}>
            Skills & Expertise
          </h2>
          <p className={`mx-auto mb-12 max-w-2xl text-center text-slate-300 transition-all duration-1000 ease-out ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`} style={{ transitionDelay: '150ms' }}>
            A comprehensive set of skills to bring your ideas to life
          </p>

          {/* Skill Cards */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
            {skills.map((skill, index) => {
              const Icon = skill.icon;
              return (
                <div
                  key={index}
                  className={`group rounded-2xl border border-slate-700/70 bg-slate-800/80 p-6 shadow-lg shadow-black/10 transition-all duration-500 ease-out hover:-translate-y-2 hover:border-blue-400/40 hover:bg-slate-800 hover:shadow-xl hover:shadow-blue-950/20 ${isVisible ? 'opacity-100 translate-y-0 scale-100' : 'opacity-0 translate-y-12 scale-90'}`}
                  style={{ transitionDelay: isVisible ? `${200 + index * 100}ms` : '0ms' }}
                >
                  <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500 to-violet-600 shadow-lg shadow-blue-950/40 transition-transform duration-300 group-hover:scale-110">
                    <Icon className="text-white" size={24} />
                  </div>
                  <h3 className="mb-2 text-white">{skill.title}</h3>
                  <p className="mb-4 text-slate-300">{skill.description}</p>
                  <div className="flex flex-wrap gap-2">
                    {skill.technologies.map((tech, i) => (
                      <span
                        key={i}
                        className="rounded-full border border-slate-600/70 bg-slate-700/60 px-3 py-1 text-sm text-slate-200"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>

        </div>
      </div>
    </>
  );
}
