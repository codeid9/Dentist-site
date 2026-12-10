export const site = {
  name: "Lumina Dental Studio",
  tagline: "A more considered approach to dentistry.",
  description:
    "Exceptional dentistry, thoughtfully delivered. Discover a calm, personal approach to lifelong oral health and confident smiles.",
  navigation: [
    { label: "Our Story", href: "#about" },
    { label: "Treatments", href: "#services" },
    { label: "Our Doctors", href: "#doctors" },
    { label: "Testimonials", href: "#testimonials" }
  ],
  hero: {
    eyebrow: "THE ART OF A CONFIDENT SMILE",
    title: "Where exceptional care meets a beautiful smile.",
    text: "Thoughtful dentistry, tailored to you. Experience a new standard of comfort, care and confidence.",
    trust: "15+ years of excellence"
  },
  about: {
    eyebrow: "WELCOME TO LUMINA",
    title: "Dentistry, with a little more thought.",
    paragraphs: [
      "At Lumina Dental Studio, we believe a great dental experience begins with being heard. Every detail of your visit is designed around your comfort, your goals and your long-term wellbeing.",
      "Our boutique practice brings together modern clinical expertise, considered technology and a warm, personal approach. The result is dentistry that feels as exceptional as it looks."
    ],
    image: "https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=1200&q=85",
    imageAlt: "Bright, contemporary dental studio interior",
    stats: [
      { value: "15+", label: "Years of care" },
      { value: "8k+", label: "Happy patients" },
      { value: "12", label: "Industry awards" }
    ]
  },
  services: {
    eyebrow: "OUR EXPERTISE",
    title: "Care for every kind of smile.",
    intro: "From a simple check-up to a complete smile transformation, your care is always personal.",
    items: [
      { number: "01", title: "Teeth Whitening", text: "A brighter, naturally radiant smile with professional whitening tailored to you." },
      { number: "02", title: "Invisalign", text: "A discreet, comfortable way to move towards the smile you have always wanted." },
      { number: "03", title: "Dental Implants", text: "Beautifully considered, long-lasting tooth replacement that feels like you." },
      { number: "04", title: "Veneers", text: "Refined porcelain artistry designed to complement your natural features." },
      { number: "05", title: "Smile Makeover", text: "A thoughtful combination of treatments, planned around your vision." },
      { number: "06", title: "Preventive Care", text: "Gentle, thorough dentistry to protect your oral health for years to come." }
    ]
  },
  reasons: {
    eyebrow: "THE LUMINA DIFFERENCE",
    title: "A better kind of dental experience.",
    items: [
      { icon: "heart", title: "Care that listens", text: "We take time to understand you, explain every option and make decisions together." },
      { icon: "sparkles", title: "A thoughtful touch", text: "Every detail, from your first welcome to your aftercare, is considered." },
      { icon: "microscope", title: "Modern expertise", text: "Advanced techniques and carefully selected technology support precise care." },
      { icon: "shield", title: "Comfort comes first", text: "A calm environment and gentle approach help you feel at ease." }
    ]
  },
  doctors: {
    eyebrow: "THE PEOPLE BEHIND YOUR SMILE",
    title: "Meet your care team.",
    intro: "A close-knit team of experienced clinicians, united by a belief in personal, thoughtful dentistry.",
    items: [
      {
        name: "Dr. Amelia Hart",
        specialty: "Cosmetic & Restorative Dentist",
        experience: "12 years of experience",
        image: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=900&q=85",
        imageAlt: "Portrait of a female dental clinician"
      },
      {
        name: "Dr. Oliver Bennett",
        specialty: "Implant & General Dentist",
        experience: "15 years of experience",
        image: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&w=900&q=85",
        imageAlt: "Portrait of a male dental clinician"
      },
      {
        name: "Dr. Sophia Chen",
        specialty: "Orthodontics & Invisalign",
        experience: "9 years of experience",
        image: "https://images.unsplash.com/photo-1594824476967-48c8b964273f?auto=format&fit=crop&w=900&q=85",
        imageAlt: "Portrait of a female dental clinician"
      }
    ]
  },
  testimonials: {
    eyebrow: "KIND WORDS",
    title: "A feeling worth sharing.",
    items: [
      { quote: "From the moment I walked in, I felt completely at ease. The team listened, explained everything and made the whole experience genuinely lovely.", name: "Charlotte M.", detail: "Whitening patient" },
      { quote: "I used to feel nervous about dental visits. Lumina has changed that completely. The care is exceptional and the results feel so natural.", name: "James R.", detail: "Restorative patient" },
      { quote: "The attention to detail is wonderful. My smile feels like me, only more confident. I could not recommend the team more highly.", name: "Priya S.", detail: "Veneers patient" }
    ]
  },
  contact: {
    eyebrow: "YOUR NEXT CHAPTER STARTS HERE",
    title: "Let's talk about your smile.",
    intro: "Whether you know exactly what you need or simply want to explore your options, we'd love to welcome you.",
    address: "24 Rosewood Avenue, London, W1K 2AB",
    phone: "+44 (0)20 7946 0821",
    email: "hello@luminadental.studio",
    hours: [
      { days: "Monday – Friday", time: "8:30 am – 6:00 pm" },
      { days: "Saturday", time: "9:00 am – 2:00 pm" },
      { days: "Sunday", time: "By appointment" }
    ],
    mapEmbed: "https://www.google.com/maps?q=Mayfair%20London&output=embed"
  },
  footer: {
    description: "Thoughtful dentistry. Beautifully personal care. A brighter kind of dental experience.",
    social: [
      { label: "Instagram", href: "https://www.instagram.com/" },
      { label: "Facebook", href: "https://www.facebook.com/" }
    ],
    copyright: "© 2026 Lumina Dental Studio. All rights reserved."
  }
};

export const serviceOptions = site.services.items.map((item) => item.title);
