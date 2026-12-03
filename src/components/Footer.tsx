import { Github, Linkedin, Mail, Heart, Instagram } from 'lucide-react';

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
    { icon: Instagram, href: 'https://www.instagram.com/oyee_nitesh__/', label: 'Instagram' },
    { icon: Mail, href: 'mailto:chaudharinitesh485@gmail.com', label: 'Email' },
  ];

  return (
    <footer className="bg-gray-900 dark:bg-black text-gray-300 py-12">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          {/* Brand */}
          <div>
            <div className="group w-12 h-12 mb-4 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white">
              N<Heart size={15} className="text-red-500 fill-red-500" />
            </div>
            <p className="text-gray-400 mb-4">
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
                    className="w-10 h-10 bg-gray-800 dark:bg-gray-900 rounded-full flex items-center justify-center hover:bg-gradient-to-r hover:from-blue-500 hover:to-purple-600 transition-all duration-300 hover:scale-110"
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
                    className="text-gray-400 hover:text-white transition-colors hover:scale-105 duration-800"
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
            <a href="mailto:chaudharinitesh485@gmail.com" className="block text-gray-400 mb-2 hover:text-white transition-colors">
              chaudharinitesh485@gmail.com
            </a>
            <a href="tel:+9779821750929" className="block text-gray-400 mb-2 hover:text-white transition-colors">
              +977 9821750929
            </a>
            <p className="text-gray-400">Kathmandu, Nepal</p>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-gray-800 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm flex items-center gap-1 text-gray-400">
            © {currentYear} Nitesh Chaudhari.
          </p>
          <p className="group text-gray-400 text-sm flex items-center gap-1">
            Made with <Heart size={16} className="text-red-500 fill-red-500" /> and lots of coffee.
          </p>
        </div>
      </div>
    </footer>
  );
}

