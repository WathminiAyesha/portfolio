import profilePhotoImg from '../assets/profile.jpg';

export const personalInfo = {
  name: "Wathmini Ayesha",
  role: "Information Systems Undergraduate",
  tagline: "Building Better Software Through Quality, Data & Intelligent Technology.",
  bio: "An Information Systems undergraduate exploring Quality Assurance, Machine Learning, Data Science and Software Development through practical projects and continuous learning.",
  university: "Sabaragamuwa University of Sri Lanka",
  faculty: "Faculty of Computing",
  department: "Department of Computing and Information Systems",
  batch: "Batch 2022/2023",
  location: "Belihuloya, Sri Lanka",
  badges: ["QA", "ML", "DATA", "SOFTWARE"],
  cvPath: `${import.meta.env.BASE_URL}documents/Wathmini-Ayesha-CV.pdf`,
  profilePhoto: profilePhotoImg,
  socials: {
    github: "https://github.com/",
    linkedin: "https://linkedin.com/",
    email: "wathmini.ayesha@example.com", // Replaceable placeholder
  },
  currentlyExploring: [
    {
      title: "Quality Assurance",
      desc: "Test automation concepts, functional verification, regression suites, and bug life cycles.",
      icon: "ShieldCheck",
    },
    {
      title: "Machine Learning",
      desc: "Supervised classification, regression modeling, and feature engineering fundamentals.",
      icon: "Brain",
    },
    {
      title: "Data Science",
      desc: "Exploratory data analysis, statistical analysis, and data mining patterns using Python.",
      icon: "BarChart3",
    },
    {
      title: "API Testing",
      desc: "RESTful endpoint assertions, status code validations, and Postman test automation collections.",
      icon: "Server",
    },
    {
      title: "Data Mining",
      desc: "Pattern recognition, clustering algorithms, and data preprocessing pipelines.",
      icon: "Database",
    },
  ],
  aboutSummary: [
    "I am an Information Systems undergraduate at Sabaragamuwa University of Sri Lanka with a genuine curiosity for how robust software is engineered, verified, and enhanced with data intelligence.",
    "Rather than rushing to broad claims, I believe in grounded learning: writing clean code, rigorously testing endpoints, understanding machine learning workflows, and collaborating through university projects and IEEE volunteering initiatives.",
    "My current academic journey centers on mastering Quality Assurance methodologies, hands-on Data Science & Machine Learning algorithms, and scalable web development foundations."
  ]
};
