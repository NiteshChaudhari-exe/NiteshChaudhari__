import '../components/customTransitions.css';
import { Mail, MapPin, Phone, Send } from 'lucide-react';
import { useState } from 'react';
import { useScrollAnimation } from '../hooks/useScrollAnimation';
import { showToast } from '../utils/toast';
import { sendContactForm, validateEmail, sanitizeInput } from '../lib/formService';

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

export function Contact() {
  const { ref, isVisible } = useScrollAnimation(0.2);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = 'Name is required';
    } else if (formData.name.trim().length < 2) {
      newErrors.name = 'Name must be at least 2 characters';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!validateEmail(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }

    if (!formData.message.trim()) {
      newErrors.message = 'Message is required';
    } else if (formData.message.trim().length < 10) {
      newErrors.message = 'Message must be at least 10 characters';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) {
      showToast('Please fix the errors in the form', 'error');
      return;
    }

    setIsSubmitting(true);

    try {
      // Sanitize inputs before sending
      const sanitizedData = {
        name: sanitizeInput(formData.name),
        email: sanitizeInput(formData.email),
        message: sanitizeInput(formData.message),
      };

      // Send form using configured service (EmailJS, Formspree, etc.)
      const response = await sendContactForm(sanitizedData);
      
      if (response.success) {
        showToast(response.message, 'success');
        setFormData({ name: '', email: '', message: '' });
        setErrors({});
      } else {
        showToast(response.message, 'error');
      }
    } catch (error) {
      console.error('Form submission error:', error);
      showToast('An unexpected error occurred. Please try again.', 'error');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
    // Clear error when user starts typing
    if (errors[name as keyof FormErrors]) {
      setErrors({
        ...errors,
        [name]: undefined,
      });
    }
  };

  return (
    <>
      <div className="container mx-auto px-6">
        <div className="max-w-5xl mx-auto" ref={ref}>
          <h2 className={`mb-4 text-center text-white transition-all duration-1000 ease-out ${isVisible ? 'opacity-100 translate-y-0 scale-100' : 'opacity-0 translate-y-16 scale-95'}`}>
            Get In Touch
          </h2>
          <p className={`mx-auto mb-12 max-w-2xl text-center text-slate-300 transition-all duration-1000 ease-out fade-delay-150 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}>
            Have a project in mind or just want to chat? Feel free to reach out!
          </p>

          <div className="grid gap-8 md:grid-cols-2">
            {/* Contact Information */}
            <div className={`rounded-2xl border border-slate-700/70 bg-slate-800/60 p-6 shadow-xl shadow-black/10 transition-all duration-700 ease-out sm:p-8 fade-delay-300 ${isVisible ? 'opacity-100 translate-x-0 scale-100' : 'opacity-0 -translate-x-16 scale-95'}`}>
              <h3 className="mb-6 text-white">Contact Information</h3>
              
              <div className="space-y-4">
                <div className="flex items-start gap-4 group">
                  <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500 to-indigo-600 shadow-lg shadow-blue-950/30 transition-transform duration-300 group-hover:scale-110">
                    <Mail className="text-white" size={20} />
                  </div>
                  <div>
                    <p className="mb-1 text-white">Email</p>
                    <a href="mailto:chaudharinitesh485@gmail.com" className="text-slate-300 transition-colors hover:text-white">
                      chaudharinitesh485@gmail.com
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4 group">
                  <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-violet-500 to-fuchsia-600 shadow-lg shadow-violet-950/30 transition-transform duration-300 group-hover:scale-110">
                    <Phone className="text-white" size={20} />
                  </div>
                  <div>
                    <p className="mb-1 text-white">Phone</p>
                    <a href="tel:+9779821750929" className="text-slate-300 transition-colors hover:text-white">
                      +977 9821750929
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4 group">
                  <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-500 to-blue-600 shadow-lg shadow-cyan-950/30 transition-transform duration-300 group-hover:scale-110">
                    <MapPin className="text-white" size={20} />
                  </div>
                  <div>
                    <p className="mb-1 text-white">Location</p>
                    <p className="text-slate-300">
                      Kathmandu, Nepal (Asia)
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-8 rounded-2xl border border-blue-300/20 bg-gradient-to-br from-blue-600 to-indigo-700 p-6 text-white shadow-lg shadow-blue-950/30">
                <h4 className="mb-2">Have a project or opportunity?</h4>
                <p className="text-sm text-blue-100">
                  I welcome conversations about projects, roles, and ideas. Send me a message and let&apos;s connect.
                </p>
              </div>
            </div>

            {/* Contact Form */}
            <div className={`rounded-2xl border border-slate-700/70 bg-slate-800/60 p-6 shadow-xl shadow-black/10 transition-all duration-700 ease-out sm:p-8 fade-delay-450 ${isVisible ? 'opacity-100 translate-x-0 scale-100' : 'opacity-0 translate-x-16 scale-95'}`}>
              <form onSubmit={handleSubmit} className="space-y-6" noValidate>
                <div>
                  <label htmlFor="name" className="mb-2 block text-slate-100">
                    Name *
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    className={`w-full rounded-xl border border-slate-700 bg-slate-900 px-4 py-3 text-slate-100 placeholder:text-slate-400 transition-all duration-300 focus:border-blue-400 focus:outline-none focus:ring-2 focus:ring-blue-500/40 ${
                      errors.name
                        ? 'border-red-500 focus:border-red-400 focus:ring-red-500/40'
                        : ''
                    }`}
                    placeholder="Your name"
                  />
                  {errors.name && (
                    <p className="mt-1 text-sm text-red-500">{errors.name}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="email" className="mb-2 block text-slate-100">
                    Email *
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className={`w-full rounded-xl border border-slate-700 bg-slate-900 px-4 py-3 text-slate-100 placeholder:text-slate-400 transition-all duration-300 focus:border-blue-400 focus:outline-none focus:ring-2 focus:ring-blue-500/40 ${
                      errors.email
                        ? 'border-red-500 focus:border-red-400 focus:ring-red-500/40'
                        : ''
                    }`}
                    placeholder="your.email@example.com"
                  />
                  {errors.email && (
                    <p className="mt-1 text-sm text-red-500">{errors.email}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="message" className="mb-2 block text-slate-100">
                    Message *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    rows={5}
                    className={`w-full resize-none rounded-xl border border-slate-700 bg-slate-900 px-4 py-3 text-slate-100 placeholder:text-slate-400 transition-all duration-300 focus:border-blue-400 focus:outline-none focus:ring-2 focus:ring-blue-500/40 ${
                      errors.message
                        ? 'border-red-500 focus:border-red-400 focus:ring-red-500/40'
                        : ''
                    }`}
                    placeholder="Your message..."
                  />
                  {errors.message && (
                    <p className="mt-1 text-sm text-red-500">{errors.message}</p>
                  )}
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-500 to-indigo-600 px-8 py-3 font-semibold text-white transition-all duration-300 hover:scale-[1.02] hover:shadow-xl hover:shadow-blue-950/30 active:scale-[0.98] focus:outline-none focus:ring-2 focus:ring-blue-300 disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:scale-100"
                  aria-busy={isSubmitting}
                >
                  {isSubmitting ? (
                    <>
                      <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                      <span>Sending...</span>
                    </>
                  ) : (
                    <>
                      <span>Send Message</span>
                      <Send size={18} />
                    </>
                  )}
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
