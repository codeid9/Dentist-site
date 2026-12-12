export const brand = {
  name: "NOVADENT",
  fullName: "NovaDent Digital Dentistry",
  tagline: "The future of dentistry is here.",
  description: "Advanced digital dentistry combining precision technology, thoughtful care and confident smiles.",
};

export const navigation = [
  { label: "Technology", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Our Approach", href: "#process" },
  { label: "Our Doctors", href: "#doctors" },
  { label: "Contact", href: "#contact" },
];

export const hero = {
  eyebrow: "NEXT-GENERATION DENTAL CARE",
  heading: "Dentistry,",
  accent: "reimagined.",
  description:
    "Where advanced technology meets exceptional care. Discover a smarter, more precise way to experience dentistry.",
  primaryCta: "Book a Scan",
  secondaryCta: "Explore Technology",
  imageAlt: "Digital dental scanning technology",
  stats: ["3D Scan in 10 min", "Same-day crowns", "Advanced laser care"],
};

export const about = {
  eyebrow: "01 / WHO WE ARE",
  heading: "Precision is our philosophy.",
  description:
    "NovaDent brings together advanced dental technology and patient-focused care. Every treatment is thoughtfully planned using digital tools designed to improve accuracy, comfort and efficiency.",
  milestones: [
    {
      year: "2018",
      title: "A vision begins",
      description: "Our journey towards technology-led dentistry starts.",
    },
    {
      year: "2020",
      title: "Digital scanning",
      description: "Introducing advanced intraoral scanning technology.",
    },
    {
      year: "2022",
      title: "Smile design lab",
      description: "Digital smile planning becomes part of our approach.",
    },
    {
      year: "2025",
      title: "Next-generation care",
      description: "Expanding precision-driven treatment experiences.",
    },
  ],
  stats: [
    { value: 12000, suffix: "+", label: "Patients cared for" },
    { value: 8, suffix: "+", label: "Years of innovation" },
    { value: 4, suffix: "", label: "Digital scanners" },
    { value: 98, suffix: "%", label: "Patient satisfaction" },
  ],
};

export const services = [
  {
    number: "01",
    title: "Digital Smile Design",
    description: "Preview your smile transformation through personalised digital planning.",
    icon: "scan-face",
  },
  {
    number: "02",
    title: "Laser Dentistry",
    description: "Advanced laser technology designed for precise dental procedures.",
    icon: "zap",
  },
  {
    number: "03",
    title: "Same-Day Crowns",
    description: "Digitally designed restorations with an efficient treatment process.",
    icon: "crown",
  },
  {
    number: "04",
    title: "Clear Aligners",
    description: "Modern orthodontic treatment with discreet clear aligner systems.",
    icon: "layers",
  },
  {
    number: "05",
    title: "Dental Implants",
    description: "Carefully planned tooth replacement using advanced digital workflows.",
    icon: "activity",
  },
  {
    number: "06",
    title: "Teeth Whitening",
    description: "Professional whitening treatments for a brighter-looking smile.",
    icon: "sparkles",
  },
];

export const features = [
  {
    number: "01",
    title: "Precision",
    heading: "Every detail. Digitally considered.",
    description: "3D imaging and digital planning help us understand your dental needs with greater clarity.",
    tag: "DIGITAL ACCURACY",
  },
  {
    number: "02",
    title: "Speed",
    heading: "Less waiting. Smarter workflows.",
    description: "Streamlined digital processes help make selected treatments more efficient.",
    tag: "EFFICIENT CARE",
  },
  {
    number: "03",
    title: "Comfort",
    heading: "Technology designed around you.",
    description: "Modern scanning and treatment techniques aim to make your dental experience more comfortable.",
    tag: "PATIENT FIRST",
  },
  {
    number: "04",
    title: "Transparency",
    heading: "Understand your treatment journey.",
    description: "Clear treatment discussions and planning help you make informed decisions.",
    tag: "CLEAR COMMUNICATION",
  },
];

export const process = {
  eyebrow: "04 / THE PROCESS",
  heading: "Four steps. One smarter experience.",
  steps: [
    {
      number: "01",
      title: "Scan",
      description: "Capture detailed digital images of your teeth and oral structures.",
    },
    {
      number: "02",
      title: "Design",
      description: "Review your personalised treatment plan with our dental team.",
    },
    {
      number: "03",
      title: "Treat",
      description: "Begin your treatment using carefully selected modern techniques.",
    },
    {
      number: "04",
      title: "Smile",
      description: "Complete your treatment journey with ongoing care and guidance.",
    },
  ],
};

export const doctors = [
  {
    name: "Dr. Adrian Mitchell",
    specialty: "DIGITAL DENTISTRY",
    qualification: "DDS, Digital Dentistry",
    bio: "Focused on precision-driven dentistry and modern digital treatment planning.",
    image: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&w=900&q=85",
  },
  {
    name: "Dr. Sophia Bennett",
    specialty: "COSMETIC DENTISTRY",
    qualification: "DDS, Aesthetic Dentistry",
    bio: "Passionate about combining advanced techniques with natural-looking results.",
    image: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=900&q=85",
  },
  {
    name: "Dr. Marcus Reed",
    specialty: "IMPLANT SPECIALIST",
    qualification: "DDS, Implant Dentistry",
    bio: "Dedicated to digitally planned restorative and implant dentistry.",
    image: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&w=900&q=85",
  },
];

export const testimonials = [
  {
    quote:
      "The digital scan made everything so easy to understand. I could actually see the treatment plan before getting started.",
    name: "Daniel R.",
    treatment: "Digital Smile Design",
    rating: 5,
  },
  {
    quote: "A completely different dental experience. The team explained every step and made me feel comfortable.",
    name: "Emily K.",
    treatment: "Dental Implants",
    rating: 5,
  },
  {
    quote: "The technology and attention to detail really impressed me. The whole process felt organised and smooth.",
    name: "Michael T.",
    treatment: "Same-Day Crowns",
    rating: 5,
  },
];

export const contact = {
  eyebrow: "09 / LET'S CONNECT",
  heading: "Your next scan starts here.",
  description: "Tell us what you are looking for. Our team will help you explore the right treatment options.",
  phone: "+1 (555) 987-6543",
  email: "hello@novadent.example",
  address: "500 Technology Avenue, San Francisco, CA",
  hours: "Monday – Saturday, 9 AM – 6 PM",
  services: services.map((service) => service.title),
  submitLabel: "Request Appointment",
  successMessage: "Thank you! Your appointment request has been received.",
};

export const footer = {
  statement: "DENTISTRY. REDEFINED.",
  description: "Smarter technology. Thoughtful dentistry. Confident smiles.",
  links: [
    { label: "Services", href: "#services" },
    { label: "Technology", href: "#about" },
    { label: "Doctors", href: "#doctors" },
    { label: "Contact", href: "#contact" },
  ],
  social: [
    { label: "Instagram", href: "#" },
    { label: "LinkedIn", href: "#" },
  ],
  copyright: "All rights reserved.",
};

export const seo = {
  title: "NovaDent Digital Dentistry | The Future of Dental Care",
  description:
    "Explore advanced digital dentistry, 3D scanning, digital smile design, laser dentistry and modern dental treatments at NovaDent.",
  url: "https://www.novadent.example",
};

export const dentistSchema = {
  "@context": "https://schema.org",
  "@type": "Dentist",
  name: brand.fullName,
  description: brand.description,
  telephone: contact.phone,
  email: contact.email,
  address: {
    "@type": "PostalAddress",
    streetAddress: "500 Technology Avenue",
    addressLocality: "San Francisco",
    addressRegion: "CA",
    addressCountry: "US",
  },
};
