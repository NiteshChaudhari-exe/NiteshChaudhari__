import { Github, Linkedin, Mail, Heart } from 'lucide-react';

export function Footer() {
  const currentYear = new Date().getFullYear();

  const footerLinks = {
    navigation: [
      { label: 'About', href: '#about' },
      { label: 'Skills', href: '#skills' },
      { label: 'Projects', href: '#projects' },
      { label: 'Contact', href: '#contact' },
    ],
  };

  const socialLinks = [
    { icon: Github, href: 'https://github.com/NiteshChaudhari-exe/', label: 'GitHub' },
    { icon: Linkedin, href: 'https://www.linkedin.com/in/chaudhariniteshraj/', label: 'LinkedIn' },
    { icon: Mail, href: 'mailto:chaudharinitesh485@gmail.com', label: 'Email' },
  ];

  return (
    <footer className="bg-gray-900 py-12 text-slate-200">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          {/* Brand */}
          <div>
            <div className="group w-12 h-12 mb-4 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white">
              N<Heart size={15} className="text-red-500 fill-red-500" />
            </div>
            <p className="mb-4 text-slate-300">
              Thoughtful web experiences, built with security and users in mind.
            </p>
            <div className="flex gap-4">
              {socialLinks.map((social, index) => {
                const Icon = social.icon;
                return (
                  <a
                    key={index}
                    href={social.href}
                    target={social.href.startsWith('http') ? '_blank' : undefined}
                    rel={social.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                    className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-gradient-to-r hover:from-blue-500 hover:to-purple-600 transition-all duration-300 hover:scale-110"
                    aria-label={social.label}
                  >
                    <Icon size={18} />
                  </a>
                );
              })}
            </div>
          </div>

          <nav aria-label="Footer navigation">
            <h4 className="text-white mb-4">Navigation</h4>
            <ul className="space-y-2">
              {footerLinks.navigation.map((link, index) => (
                <li key={index}>
                  <a
                    href={link.href}
                    className="text-slate-300 transition-colors duration-800 hover:scale-105 hover:text-white"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Contact */}
          <div>
            <h4 className="text-white mb-4">Get In Touch</h4>
            <a href="mailto:chaudharinitesh485@gmail.com" className="mb-2 block text-slate-300 transition-colors hover:text-white">
              chaudharinitesh485@gmail.com
            </a>
            <a href="tel:+9779821750929" className="mb-2 block text-slate-300 transition-colors hover:text-white">
              +977 9821750929
            </a>
            <p className="text-slate-300">Kathmandu, Nepal</p>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-gray-800 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="flex items-center gap-1 text-sm text-slate-300">
            © {currentYear} Nitesh Chaudhari.
          </p>
          <p className="group flex items-center gap-1 text-sm text-slate-300">
            Made with <Heart size={16} className="text-red-500 fill-red-500" /> and lots of coffee.
          </p>
        </div>
      </div>
    </footer>
  );
}

