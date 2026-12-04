import { useScrollAnimation } from '../hooks/useScrollAnimation';

export function About() {
  const { ref, isVisible } = useScrollAnimation(0.2);

  return (
    <>
      {/* Parallax Background Element */}
      <div 
        className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-br from-blue-400/10 to-violet-400/10 rounded-full blur-3xl pointer-events-none"
      ></div>
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-4xl mx-auto" ref={ref}>
          <h2 className={`mb-12 text-center text-slate-50 transition-all duration-1000 ease-out ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-16'}`}>
            About Me
          </h2>
          
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className={`transition-all duration-1000 ease-out delay-200 ${isVisible ? 'opacity-100 translate-x-0 scale-100' : 'opacity-0 -translate-x-16 scale-95'}`}>
              <img
                src="/assets/me.png"
                alt="Nitesh Chaudhari"
                className="w-full h-auto rounded-2xl border border-slate-700/70 shadow-2xl shadow-black/30 transition duration-300 hover:border-blue-400/50 hover:shadow-blue-950/30"
              />
            </div>
            
            <div className={`space-y-4 transition-all duration-1000 ease-out delay-500 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-16'}`}>
              <h3 className="mb-4 text-slate-50">Crafting Secure & Impactful Digital Solutions</h3>
              <p className="mb-4 text-slate-300">
                I’m a full-stack developer and cybersecurity enthusiast who enjoys building clear, performant web applications with security and privacy in mind.
              </p>
              <p className="mb-4 text-slate-300">
                I’m interested in the intersection of design, engineering, and security: turning ideas into accessible, maintainable products and understanding how to protect the people who use them.
              </p>
              <p className="mb-4 text-slate-300">
                I bring curiosity and care to the details, from thoughtful interfaces and performance to safer engineering practices. Outside of building, I enjoy exploring security challenges and learning through CTFs.
              </p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}