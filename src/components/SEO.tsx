import { useEffect } from 'react';

interface SEOProps {
  title?: string;
  description?: string;
  author?: string;
  image?: string;
  url?: string;
}

export function SEO({
  title = 'Nitesh Chaudhari | Full-Stack Developer & Cybersecurity',
  description = 'Nitesh Chaudhari is a Kathmandu-based full-stack developer and cybersecurity enthusiast building secure, accessible web experiences.',
  author = 'Nitesh Chaudhari',
  image = 'https://niteshchaudhari.vercel.app/assets/me.jpg',
  url = 'https://niteshchaudhari.vercel.app/',
}: SEOProps) {
  useEffect(() => {
    document.title = title;

    const metaTags = [
      { name: 'description', content: description },
      { name: 'author', content: author },
      { name: 'robots', content: 'index, follow, max-image-preview:large' },
      { name: 'theme-color', content: '#111827' },
      { property: 'og:type', content: 'website' },
      { property: 'og:url', content: url },
      { property: 'og:site_name', content: 'Nitesh Chaudhari Portfolio' },
      { property: 'og:locale', content: 'en_US' },
      { property: 'og:title', content: title },
      { property: 'og:description', content: description },
      { property: 'og:image', content: image },
      { name: 'twitter:card', content: 'summary_large_image' },
      { name: 'twitter:url', content: url },
      { name: 'twitter:title', content: title },
      { name: 'twitter:description', content: description },
      { name: 'twitter:image', content: image },
      { name: 'twitter:image:alt', content: `${author} portfolio profile photo` },
    ];

    metaTags.forEach(({ name, property, content }) => {
      const attribute = name ? 'name' : 'property';
      const value = name || property;

      let element = document.querySelector(`meta[${attribute}="${value}"]`);

      if (!element) {
        element = document.createElement('meta');
        element.setAttribute(attribute, value!);
        document.head.appendChild(element);
      }

      element.setAttribute('content', content);
    });

    let canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.rel = 'canonical';
      document.head.appendChild(canonical);
    }
    canonical.href = url;

    const structuredData = {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'Person',
          name: author,
          url,
          image,
          jobTitle: 'Full-Stack Developer and Cybersecurity Enthusiast',
          description,
          address: {
            '@type': 'PostalAddress',
            addressLocality: 'Kathmandu',
            addressCountry: 'NP',
          },
          sameAs: [
            'https://github.com/NiteshChaudhari-exe/',
            'https://www.linkedin.com/in/chaudhariniteshraj/',
            'https://www.instagram.com/oyee_nitesh__/',
          ],
          knowsAbout: [
            'Full-stack web development',
            'Front-end development',
            'Back-end development',
            'React',
            'TypeScript',
            'Next.js',
            'Node.js',
            'REST APIs',
            'PostgreSQL',
            'MongoDB',
            'Tailwind CSS',
            'Web application security',
            'Cybersecurity',
            'Accessible web design',
            'UI/UX design',
          ],
        },
        {
          '@type': 'WebSite',
          name: `${author} Portfolio`,
          url,
          inLanguage: 'en',
        },
      ],
    };

    let scriptElement = document.querySelector<HTMLScriptElement>('script[type="application/ld+json"]');
    if (!scriptElement) {
      scriptElement = document.createElement('script');
      scriptElement.setAttribute('type', 'application/ld+json');
      document.head.appendChild(scriptElement);
    }
    scriptElement.textContent = JSON.stringify(structuredData);
  }, [title, description, author, image, url]);

  return null;
}
