export const personalInfo = {
  name: "Mohan Raj S",
  role: "Full Stack Developer",
  email: "mohanrajsaravanan28@gmail.com",
  phone: "+91-70108 95454",
  github: "https://github.com/MoGGsss",
  linkedin: "https://linkedin.com/in/moggss",
  location: "Chennai, India",
  heroTagline:
    "Passionate about web development and applied AI — from responsive frontends to deep learning research.",
  objective:
    "To obtain a Full Stack Developer position in a dynamic organization where I can leverage my skills in web development, programming, and applied AI to design and develop scalable, efficient, and user-centric applications, while continuously enhancing my technical and problem-solving abilities.",
  profileImage: "/profile.png",
};

export const education = [
  {
    degree: "B.Tech Information Technology",
    institution: "St. Joseph's College of Engineering",
    duration: "2022 - 2026",
    score: "CGPA: 8.3",
  },
  {
    degree: "Higher Secondary Education",
    institution: "Nellai Nadar Mat. Hr. Sec. School",
    duration: "Graduated",
    score: "12th: 89%, 10th: 77%",
  },
];

export const experience = [
  {
    role: "Java Developer Intern",
    company: "Prochant",
    duration: "Aug 2025 - Sep 2025",
    type: "Internship",
    responsibilities: [
      "Worked with Core Java concepts including OOP, Collections, and Exception Handling to develop and improve backend logic.",
      "Debugged and optimized code, implemented basic CRUD operations, and used Git for version control while collaborating in a team environment.",
    ],
  },
  {
    role: "Web Developer Intern",
    company: "Trios Technologies",
    duration: "Jul 2024 - Aug 2024",
    type: "Internship",
    responsibilities: [
      "Developed and maintained responsive web pages using HTML, CSS, and JavaScript, ensuring proper layout, usability, and cross-browser compatibility.",
      "Identified and fixed UI issues, updated website content, and used Git for version control while collaborating with team members.",
    ],
  },
];

export const projects = [
  {
    title: "AI-Based Preterm Birth Prediction System",
    description:
      "Developed a deep learning model using uterine EMG spectrograms (STFT) with EfficientNet, Transfer Learning, and Attention Mechanisms for early prediction of preterm birth. Achieved 94.8% accuracy and 0.97 AUC using Focal Loss for class imbalance.",
    highlights: [
      "94.8% accuracy with 0.97 AUC",
      "Grad-CAM for model interpretability",
      "Focal Loss for class imbalance handling",
    ],
    tags: ["Python", "PyTorch", "EfficientNet", "Grad-CAM", "Deep Learning"],
    featured: true,
  },
  {
    title: "Automated Breast Lesion Segmentation",
    description:
      "Built an image segmentation system using OpenCV, NumPy, and Scikit-image, applying preprocessing, region growing, and morphological operations. Improved accuracy using contrast enhancement and noise reduction.",
    highlights: [
      "Jaccard Similarity Index (IoU) evaluation",
      "Adaptive thresholding pipeline",
      "Morphological operations refinement",
    ],
    tags: ["OpenCV", "NumPy", "Scikit-image", "Image Processing"],
    featured: true,
  },
];

export const skills = {
  Programming: ["Python", "Java", "JavaScript"],
  Frontend: ["HTML5", "CSS", "React", "Bootstrap 5"],
  "Backend & DB": ["Node.js", "MySQL", "MongoDB"],
  "AI & Libraries": ["OpenCV", "NumPy", "Scikit-image", "Matplotlib"],
  Techniques: [
    "Region Growing",
    "Morphological Operations",
    "Jaccard Index (IoU)",
    "Transfer Learning",
    "Attention Mechanisms",
  ],
};

export const certifications = [
  { name: "Java Fundamentals", issuer: "Oracle Academy" },
  { name: "Ethical Hacking & Python for Data Science", issuer: "NPTEL" },
  { name: "Introduction to Cybersecurity", issuer: "Cisco" },
  { name: "Figma for Beginners", issuer: "CDW" },
  { name: "GitHub Foundations", issuer: "GitHub" },
];

export const achievements = [
  {
    title: "Smart India Hackathon 2024",
    description:
      "Participated in SIH 2024, presenting solutions for a Delivery Slot Booking Application and Police FIR Drafting System.",
  },
  {
    title: "Research Paper Presentation",
    description:
      "Presented research paper titled 'Deep Learning Based Preterm Birth Prediction System' at ICBDML 2026.",
  },
];

export const navLinks = [
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "education", label: "Education" },
  { id: "contact", label: "Contact" },
];
