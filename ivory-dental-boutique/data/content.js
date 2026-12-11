const dentalImages = {
  treatment: "https://images.unsplash.com/photo-1662837625421-5fd8ed6131a0?auto=format&fit=crop&w=1200&q=85",
  clinic: "https://images.unsplash.com/photo-1642844771937-23accb161a3d?auto=format&fit=crop&w=1200&q=85",
  cleaning: "https://images.unsplash.com/photo-1663755489920-5e09f66d011a?auto=format&fit=crop&w=1200&q=85",
};

export const brand = {
  name: "IVORY",
  fullName: "Ivory Dental Boutique",
  tagline: "The art of your smile.",
  description:
    "A boutique cosmetic dentistry studio creating confident, beautifully individual smiles through thoughtful design and modern dental care.",
};

export const navigation = [
  { number: "01", label: "About", href: "#about" },
  { number: "02", label: "Services", href: "#services" },
  { number: "03", label: "The Difference", href: "#difference" },
  { number: "04", label: "Our Doctors", href: "#doctors" },
  { number: "05", label: "Contact", href: "#contact" },
];

export const hero = {
  eyebrow: "COSMETIC DENTISTRY · EST. 2018",
  heading: "A smile that feels like",
  accent: "you.",
  description: "Thoughtful smile design. Exceptional artistry. Dentistry that sees the beauty in you.",
  cta: "Design My Smile",
  image: dentalImages.treatment,
  imageAlt: "Dentist examining a patient in a dental clinic",
  badge: "COSMETIC DENTISTRY • SMILE DESIGN •",
};

export const about = {
  number: "01",
  eyebrow: "A DIFFERENT KIND OF DENTISTRY",
  heading: "Beauty is in the details.",
  quote: "Your smile is personal. The way we care for it should be too.",
  description:
    "At Ivory, we believe cosmetic dentistry is more than changing the way teeth look. It is about understanding your individuality and creating a smile that feels naturally yours.",
  image: dentalImages.clinic,
  imageAlt: "Modern dental clinic treatment room",
  secondaryImage: dentalImages.cleaning,
  secondaryImageAlt: "Dental professional providing patient care",
};

export const services = [
  {
    number: "01",
    title: "Porcelain Veneers",
    description: "Artfully crafted details for a naturally beautiful smile.",
    image: dentalImages.treatment,
  },
  {
    number: "02",
    title: "Teeth Whitening",
    description: "A brighter smile with professional whitening treatments.",
    image: dentalImages.cleaning,
  },
  {
    number: "03",
    title: "Smile Design",
    description: "A personalised approach to your ideal smile.",
    image: dentalImages.clinic,
  },
  {
    number: "04",
    title: "Invisalign",
    description: "A discreet way to create a beautifully aligned smile.",
    image: dentalImages.treatment,
  },
  {
    number: "05",
    title: "Dental Bonding",
    description: "Subtle refinements for a more balanced appearance.",
    image: dentalImages.cleaning,
  },
  {
    number: "06",
    title: "Gum Contouring",
    description: "Refining your gum line for a harmonious smile.",
    image: dentalImages.clinic,
  },
];

export const difference = {
  eyebrow: "THE IVORY DIFFERENCE",
  heading: "Not just dentistry. An art form.",
  points: [
    {
      number: "01",
      title: "Designed around you.",
      description: "Every smile begins with your features, personality and goals.",
    },
    {
      number: "02",
      title: "Artistry meets precision.",
      description: "Thoughtful planning and modern techniques guide every detail.",
    },
    {
      number: "03",
      title: "Never one-size-fits-all.",
      description: "Your treatment is personal, considered and carefully tailored.",
    },
    {
      number: "04",
      title: "Comfort in every detail.",
      description: "A calm boutique experience from consultation to final result.",
    },
  ],
};

export const beforeAfter = {
  eyebrow: "REAL SMILES, THOUGHTFULLY TRANSFORMED",
  heading: "The beauty of a little change.",
  cases: [
    {
      id: "case-01",
      label: "The Natural Refresh",
      treatment: "Smile Design",
      before: dentalImages.clinic,
      after: dentalImages.treatment,
      alt: "Illustrative dental treatment images, demo case only",
    },
    {
      id: "case-02",
      label: "The Bright Edit",
      treatment: "Teeth Whitening",
      before: dentalImages.treatment,
      after: dentalImages.cleaning,
      alt: "Illustrative dental care images, demo case only",
    },
    {
      id: "case-03",
      label: "The Refined Smile",
      treatment: "Porcelain Veneers",
      before: dentalImages.cleaning,
      after: dentalImages.clinic,
      alt: "Illustrative cosmetic dentistry images, demo case only",
    },
  ],
};

export const doctors = [
  {
    name: "Dr. Amelia Hart",
    specialty: "COSMETIC DENTIST",
    qualification: "DDS, Cosmetic Dentistry",
    bio: "Combining an eye for detail with a thoughtful approach to natural-looking smile transformations.",
    image: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=900&q=85",
    imageAlt: "Portrait of a female dental professional",
  },
  {
    name: "Dr. Ethan Cole",
    specialty: "SMILE DESIGN SPECIALIST",
    qualification: "DDS, Aesthetic Dentistry",
    bio: "Passionate about personalised smile design and the balance between aesthetics and function.",
    image: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&w=900&q=85",
    imageAlt: "Portrait of a male dental professional",
  },
  {
    name: "Dr. Olivia Reed",
    specialty: "RESTORATIVE DENTIST",
    qualification: "DDS, Restorative Dentistry",
    bio: "Focused on thoughtful restorative care that helps every patient feel confident.",
    image: "https://images.unsplash.com/photo-1594824476967-48c8b964273f?auto=format&fit=crop&w=900&q=85",
    imageAlt: "Portrait of a female dental professional",
  },
];

export const testimonials = [
  {
    quote:
      "For the first time, I feel like my smile truly reflects who I am. The entire experience was thoughtful and beautiful.",
    name: "Charlotte M.",
    treatment: "Smile Design",
  },
  {
    quote: "Every detail felt personal. I never felt rushed, and the result was exactly the natural look I wanted.",
    name: "Sophie R.",
    treatment: "Porcelain Veneers",
  },
  {
    quote:
      "The team made me feel comfortable from the very first consultation. I couldn't be happier with my experience.",
    name: "James L.",
    treatment: "Teeth Whitening",
  },
];

export const contact = {
  eyebrow: "YOUR NEXT CHAPTER STARTS HERE",
  heading: "Let's talk smiles.",
  description: "Tell us a little about the smile you've been dreaming of. We'd love to hear from you.",
  phone: "+1 (555) 123-4567",
  email: "hello@ivorydental.com",
  address: "123 Madison Avenue, New York, NY",
  hours: "Monday – Friday, 9 AM – 6 PM",
  treatments: [
    "Porcelain Veneers",
    "Teeth Whitening",
    "Smile Design",
    "Invisalign",
    "Dental Bonding",
    "Gum Contouring",
    "Not Sure Yet",
  ],
  submitLabel: "Send Inquiry",
  successMessage: "Thank you for reaching out. Your inquiry has been received.",
};

export const footer = {
  statement: "MAKE ROOM FOR YOUR SMILE.",
  description: "Thoughtful cosmetic dentistry for smiles that feel beautifully you.",
  links: [
    { label: "Instagram", href: "#" },
    { label: "Pinterest", href: "#" },
    { label: "Contact", href: "#contact" },
  ],
  copyright: "All rights reserved.",
};

export const seo = {
  title: "Ivory Dental Boutique | The Art of Your Smile",
  description:
    "Discover personalised cosmetic dentistry, smile design, porcelain veneers and teeth whitening at Ivory Dental Boutique.",
  url: "https://www.ivorydental.com",
};

export const dentistSchema = {
  "@context": "https://schema.org",
  "@type": "Dentist",
  name: brand.fullName,
  description: brand.description,
  image: hero.image,
  telephone: contact.phone,
  email: contact.email,
  address: {
    "@type": "PostalAddress",
    streetAddress: "123 Madison Avenue",
    addressLocality: "New York",
    addressRegion: "NY",
    addressCountry: "US",
  },
};
