import {
  Brain, Cpu, Database, Eye, Languages, ShieldCheck, Wifi, BarChart3,
  GraduationCap, Award, BookOpen, Briefcase, Users, Presentation, Calendar,
  FileText, Trophy, Sparkles,
} from "lucide-react";

export const PROFILE = {
  name: "Pravin Dabhade",
  designation: "Assistant Professor",
  department: "Faculty of Science & Technology",
  program: "B.Sc. Data Science & Artificial Intelligence",
  institution: "JSPM University, Pune",
  tagline:
    "Empowering the Next Generation of AI and Data Science Professionals Through Innovation, Research, and Academic Excellence.",
  email: "PAD1.SCOS@JSPMUNI.AC.IN",
  emailDisplay: "pad1.scos@jspmuni.ac.in",
  location: "JSPM University, Pune, Maharashtra, India",
  profiles: {
    googleScholar: "https://scholar.google.com/citations?user=1J3h6JUAAAAJ&hl=en",
    orcid: "#",
    scopus: "#",
    researchGate: "#",
    github: "#",
    linkedin: "#",
  },
};

export const RESEARCH_INTERESTS = [
  { icon: Brain, title: "Artificial Intelligence", desc: "Intelligent systems, reasoning, and adaptive learning models for real-world impact.", impact: "Cited 120+ times" },
  { icon: Cpu, title: "Machine Learning", desc: "Supervised, unsupervised, and reinforcement learning across applied domains.", impact: "8 active projects" },
  { icon: Database, title: "Data Science", desc: "Statistical modeling, analytics pipelines, and big-data processing.", impact: "5 industry partners" },
  { icon: Sparkles, title: "Deep Learning", desc: "Neural architectures for vision, language, and multimodal intelligence.", impact: "3 publications" },
  { icon: Languages, title: "Natural Language Processing", desc: "Transformers, sentiment analysis, and conversational AI systems.", impact: "2 patents pending" },
  { icon: Eye, title: "Computer Vision", desc: "Image recognition, segmentation, and edge-deployed vision systems.", impact: "Open-source toolkit" },
  { icon: ShieldCheck, title: "Cyber Security", desc: "ML-driven threat detection, anomaly analysis, and secure systems design.", impact: "Industry collaboration" },
  { icon: Wifi, title: "Internet of Things", desc: "Edge AI, sensor networks, and intelligent connected environments.", impact: "4 prototypes deployed" },
];

export const QUALIFICATIONS = [
  { year: "2023 – Present", degree: "Ph.D. (Pursuing)", field: "Artificial Intelligence & Data Science", inst: "University Placeholder", icon: GraduationCap },
  { year: "2018 – 2020", degree: "M.Tech / M.Sc.", field: "Computer Science / Data Science", inst: "University Placeholder", icon: GraduationCap },
  { year: "2014 – 2018", degree: "B.E. / B.Tech.", field: "Computer Engineering", inst: "University Placeholder", icon: GraduationCap },
  { year: "2024", degree: "Certifications", field: "Deep Learning Specialization · AWS ML · NPTEL AI", inst: "Coursera · AWS · NPTEL", icon: Award },
];

export const EXPERIENCE = [
  {
    role: "Assistant Professor",
    place: "JSPM University, Pune",
    dept: "Faculty of Science & Technology · B.Sc. Data Science & AI",
    period: "Present",
    desc: "Designing and delivering undergraduate curriculum in Data Science and AI; mentoring student research and capstone projects.",
    current: true,
  },
  { role: "Visiting Faculty", place: "Institution Placeholder", dept: "Department of Computer Science", period: "2022 – 2023", desc: "Delivered courses on Python programming, statistics, and applied machine learning." },
  { role: "Research Assistant", place: "Research Institute Placeholder", dept: "AI & Data Science Lab", period: "2020 – 2022", desc: "Contributed to funded research in machine learning and natural language processing." },
];

export const COURSES = [
  { code: "DSAI-101", title: "Introduction to Data Science", level: "UG · Semester I", year: "2025-26", icon: Database },
  { code: "DSAI-201", title: "Artificial Intelligence", level: "UG · Semester III", year: "2025-26", icon: Brain },
  { code: "DSAI-202", title: "Machine Learning", level: "UG · Semester IV", year: "2025-26", icon: Cpu },
  { code: "DSAI-102", title: "Python Programming", level: "UG · Semester I", year: "2025-26", icon: FileText },
  { code: "DSAI-203", title: "Data Analytics", level: "UG · Semester III", year: "2025-26", icon: BarChart3 },
  { code: "DSAI-103", title: "Statistics for Data Science", level: "UG · Semester II", year: "2025-26", icon: BarChart3 },
  { code: "DSAI-301", title: "Deep Learning", level: "UG · Semester V", year: "2025-26", icon: Sparkles },
];

export const PUBLICATIONS = [
  { type: "Journal", title: "A Hybrid Deep Learning Approach for Multi-Class Image Classification", venue: "International Journal of AI Research", year: 2024, authors: "Pravin Anna, et al.", doi: "#", citations: 18 },
  { type: "Conference", title: "Explainable AI for Healthcare Diagnostics: A Comparative Study", venue: "IEEE International Conference on AI", year: 2024, authors: "Pravin Anna, Co-author", doi: "#", citations: 12 },
  { type: "Journal", title: "Transformer-Based Models for Low-Resource NLP Tasks", venue: "Springer Journal of Machine Intelligence", year: 2023, authors: "Pravin Anna, et al.", doi: "#", citations: 24 },
  { type: "Book Chapter", title: "Applied Machine Learning in IoT Environments", venue: "Springer Handbook of Edge Computing", year: 2023, authors: "Pravin Anna", doi: "#", citations: 6 },
  { type: "Conference", title: "Anomaly Detection in Network Traffic using Hybrid ML Models", venue: "ACM Cybersecurity Symposium", year: 2023, authors: "Pravin Anna, et al.", doi: "#", citations: 9 },
  { type: "Patent", title: "System and Method for Adaptive Sensor Fusion in IoT Networks", venue: "Indian Patent Office (Pending)", year: 2024, authors: "Pravin Anna", doi: "#", citations: 0 },
  { type: "Book", title: "Foundations of Data Science (Edited Volume)", venue: "Academic Press · ISBN Placeholder", year: 2025, authors: "Pravin Anna (Editor)", doi: "#", citations: 0 },
];

export const PROJECTS = [
  { title: "AI-Powered Crop Yield Prediction", agency: "DST · Placeholder Grant", duration: "2024 – 2026", role: "Principal Investigator", status: "Ongoing", desc: "Developing deep-learning models that fuse satellite and IoT-sensor data to predict regional crop yields." },
  { title: "Explainable AI for Medical Imaging", agency: "ICMR · Placeholder Grant", duration: "2023 – 2025", role: "Co-Investigator", status: "Ongoing", desc: "Building interpretable deep models for radiology diagnostics, with clinician-in-the-loop validation." },
  { title: "NLP Toolkit for Indian Languages", agency: "Institutional Seed Grant", duration: "2022 – 2024", role: "Principal Investigator", status: "Completed", desc: "Open-source models and datasets for low-resource Indian languages, deployed to community users." },
  { title: "IoT Smart Campus Initiative", agency: "JSPM University", duration: "2024 – Present", role: "Faculty Lead", status: "Ongoing", desc: "Deploying edge-AI sensor networks across campus facilities for sustainability analytics." },
];

export const STATS = [
  { value: 25, suffix: "+", label: "Publications", icon: BookOpen },
  { value: 180, suffix: "+", label: "Citations", icon: Trophy },
  { value: 8, suffix: "", label: "Research Projects", icon: Briefcase },
  { value: 22, suffix: "+", label: "Workshops Conducted", icon: Presentation },
  { value: 120, suffix: "+", label: "Students Guided", icon: Users },
  { value: 7, suffix: "+", label: "Years of Experience", icon: Calendar },
];

export const STUDENT_STATS = [
  { value: 120, suffix: "+", label: "Students Guided" },
  { value: 35, suffix: "+", label: "Research Projects Mentored" },
  { value: 50, suffix: "+", label: "Academic Activities" },
  { value: 22, suffix: "+", label: "Workshops Conducted" },
];

export const EVENTS = [
  { type: "FDP", title: "Faculty Development Program on Generative AI", venue: "JSPM University, Pune", date: "Aug 2025", role: "Resource Person" },
  { type: "Workshop", title: "Hands-on Machine Learning with Python", venue: "Affiliated College, Pune", date: "Mar 2025", role: "Convener" },
  { type: "STTP", title: "Short Term Training on Deep Learning", venue: "AICTE Sponsored", date: "Dec 2024", role: "Coordinator" },
  { type: "Conference", title: "International Conference on AI for Society", venue: "Springer Proceedings", date: "Oct 2024", role: "Presenter" },
  { type: "Seminar", title: "Industry 4.0 and Data-Driven Education", venue: "JSPM University", date: "Feb 2024", role: "Invited Speaker" },
];

export const AWARDS = [
  { title: "Best Faculty Award", from: "JSPM University", year: "2024", icon: Trophy },
  { title: "Young Researcher Recognition", from: "AI Research Society of India", year: "2023", icon: Award },
  { title: "Outstanding Paper Award", from: "IEEE International Conference", year: "2023", icon: FileText },
  { title: "Innovation Grant", from: "Institutional Research Council", year: "2024", icon: Sparkles },
  { title: "Member, IEEE Computer Society", from: "IEEE", year: "Since 2021", icon: ShieldCheck },
  { title: "Reviewer, Springer & Elsevier Journals", from: "Multiple journals", year: "Since 2022", icon: BookOpen },
];

export const FAQ_ACADEMIC = [
  { q: "How can students reach out for project guidance?", a: "Students may write to the official email with their topic of interest. Office hours are posted on the department notice board each semester." },
  { q: "Are research internships available?", a: "Yes — short-term and semester-long research internships in AI/ML and Data Science are offered to motivated undergraduate students based on availability." },
  { q: "Which areas are currently open for PhD/M.Tech collaboration?", a: "Open areas include Deep Learning, NLP for Indian languages, Explainable AI for healthcare, and Edge-AI for IoT." },
];
