export const projects = [
  {
    id: 1,
    title: "Naibet",
    category: "React Native",
    description: "Bespoke, and comprehensive sportsbook, casino, and virtual games platform. Features include player management, betting history, and real-time transaction monitoring.",
    image: "/assets/naibet.png",
    link: "https://app.naibet.com/?utm_source=SocialMedia&utm_medium=Banner&utm_campaign=App&utm_id=AppDownload",
    tags: ["React Native", "Sportsbook", "Casino", "Redux", "Real-time Data"],
    featured: true
  },
  {
    id: 2,
    title: "iSHOUT!",
    category: "React Native",
    description: "Virtual engagement platform for adolescent girls and young women (AGYW), housed on a dedicated, data-free mobile web app. Connects prevention programs with biomedical services.",
    image: "/assets/Ishout.png",
    link: "https://play.google.com/store/apps/details?id=org.shoutitnow.ishout&hl=en&pli=1",
    tags: ["React Native", "Health", "Social Impact", "Mobile App"],
    featured: true
  },
  {
    id: 3,
    title: "American Swiss E-commerce",
    category: "Web Development",
    description: "Revamped e-commerce platform implementing modern UI/UX design principles that increased user engagement by 60% and conversion rates by 25%.",
    image: null, // Placeholder or use a generic icon in the component
    link: "#",
    tags: ["React", "E-commerce", "UI/UX", "Conversion Optimization"],
    featured: false
  },
  {
    id: 4,
    title: "Old Mutual Motor Insurance",
    category: "Web App",
    description: "Digital transformation of the motor insurance sales journey, covering third-party and comprehensive covers, resulting in a 35% increase in online policy purchases.",
    image: null,
    link: "#",
    tags: ["React", "Redux", "TypeScript", "Fintech"],
    featured: false
  },
  {
    id: 5,
    title: "Sygnia Marketing Solutions",
    category: "Web Development",
    description: "High-converting marketing solutions using A/B testing methodologies and user research insights, resulting in 40% increase in qualified leads.",
    image: null,
    link: "#",
    tags: ["React", "A/B Testing", "Marketing Tech"],
    featured: false
  },
  {
    id: 6,
    title: "OSP Scan & Admin Dashboard",
    category: "Web App",
    description: "Assessment tool and comprehensive admin dashboard for non-profit organizations, featuring survey management and CMS integration.",
    image: null,
    link: "#",
    tags: ["React", "TypeScript", "Apollo GraphQL", "Tailwind CSS"],
    featured: false
  }
];

export const experience = [
  {
    id: 1,
    role: "Senior Frontend Engineer",
    company: "Curtis and Fletcher",
    period: "Jul 2024 — Present",
    location: "Nairobi",
    description: "Leading frontend development for a comprehensive gaming and betting platform.",
    achievements: [
      "Architected player management system serving thousands of active users daily.",
      "Developed advanced sports betting features with real-time data synchronization.",
      "Built sophisticated self-exclusion management system ensuring regulatory compliance.",
      "Implemented comprehensive data export functionality improving operational efficiency by 40%."
    ],
    stack: ["React", "React Native", "Next.js", "TypeScript", "Redux", "Tailwind CSS"]
  },
  {
    id: 2,
    role: "Senior Frontend Engineer",
    company: "Old Mutual",
    period: "Jul 2023 — Jul 2024",
    location: "Nairobi",
    description: "Led frontend development for digital insurance solutions, improving user experience and business metrics.",
    achievements: [
      "Spearheaded motor insurance digital transformation, increasing online policy purchases by 35%.",
      "Engineered health insurance quotation platform achieving NPS of 42%.",
      "Optimized application performance reducing page load times by 45%."
    ],
    stack: ["JavaScript", "React", "Redux", "Apollo GraphQL", "TypeScript"]
  },
  {
    id: 3,
    role: "Software Engineer (Contract)",
    company: "PLUSPLUSMINUS",
    period: "Jul 2021 — Jul 2024",
    location: "Johannesburg",
    description: "Delivered high-impact web solutions for e-commerce and financial services clients.",
    achievements: [
      "Revamped American Swiss E-commerce platform increasing conversion rates by 25%.",
      "Developed marketing solutions for Sygnia resulting in 40% increase in qualified leads.",
      "Architected OSP Scan assessment tool and Admin dashboard."
    ],
    stack: ["React", "TypeScript", "Apollo GraphQL", "Tailwind CSS", "Contentful"]
  },
  {
    id: 4,
    role: "Software Engineer (Contract)",
    company: "UAP Old Mutual",
    period: "Jan 2021 — Oct 2021",
    location: "Nairobi",
    description: "Built comprehensive insurance application journeys for travel and car insurance.",
    achievements: [
      "Increased online application completion rates by 50%.",
      "Integrated multiple payment gateways (MPESA, Paystack, Flutterwave).",
      "Created reusable React component library improving development efficiency by 30%."
    ],
    stack: ["JavaScript", "React", "Redux", "Apollo GraphQL", "Gatsby"]
  },
  {
    id: 5,
    role: "Software Engineer",
    company: "Julla",
    period: "Feb 2020 — Feb 2021",
    location: "Nairobi",
    description: "Developed full-featured e-commerce platform for merchants.",
    achievements: [
      "Implemented delivery management system with real-time tracking.",
      "Integrated multiple logistics provider APIs."
    ],
    stack: ["JavaScript", "React", "Redux"]
  },
  {
    id: 6,
    role: "Junior Software Engineer",
    company: "Andela",
    period: "Nov 2018 — Nov 2019",
    location: "Nairobi",
    description: "Completed intensive software engineering bootcamp and worked on asset management platform.",
    achievements: [
      "Co-developed Activo asset management platform reducing manual oversight by 70%."
    ],
    stack: ["JavaScript", "React", "Redux", "Python"]
  }
];
