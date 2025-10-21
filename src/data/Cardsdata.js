import { Code, Database, Server, Cpu, Users } from "lucide-react";

const cardsData = [
  {
    title: "Frontend Interview",
    desc: "Prepare for frontend developer interviews with HTML, CSS, JavaScript, TypeScript, and modern frameworks like React, Next.js, and Angular. Focus on responsive design, state management, cross-browser compatibility, accessibility, and performance optimization.",
    tag: "Technical",
    initials: "F",
    rating: "4.6/5",
    color: "from-blue-500 to-purple-500",
    icon: Code,
  },
  {
    title: "Backend Interview",
    desc: "Get ready for backend interviews covering Node.js, Express, Django, Flask, Spring Boot, .NET Core, and FastAPI. Practice API design, authentication, microservices, concurrency, scalability, and cloud integration with AWS, Azure, and GCP.",
    tag: "Technical",
    initials: "B",
    rating: "4.5/5",
    color: "from-green-500 to-teal-500",
    icon: Server,
  },
  {
    title: "Database Interview",
    desc: "Master database concepts with SQL, PostgreSQL, MySQL, MongoDB, Redis, and Cassandra. Practice advanced queries, joins, indexing, transactions, triggers, query optimization, sharding, and data modeling for both relational and NoSQL databases.",
    tag: "Technical",
    initials: "D",
    rating: "4.7/5",
    color: "from-indigo-500 to-blue-500",
    icon: Database,
  },
  {
    title: "AI/ML Interview",
    desc: "Prepare for AI/ML roles with Python, TensorFlow, PyTorch, Scikit-learn, and Keras. Practice supervised and unsupervised algorithms, deep learning, NLP, computer vision, data preprocessing, model deployment, and AI system design.",
    tag: "Technical",
    initials: "A",
    rating: "4.8/5",
    color: "from-pink-500 to-purple-500",
    icon: Cpu,
  },
  {
    title: "HR Interview",
    desc: "Get ready for HR and behavioral rounds. Practice communication skills, teamwork, leadership qualities, conflict resolution, problem-solving scenarios, and cultural fit assessments. Prepare for common questions like strengths, weaknesses, and career goals.",
    tag: "HR",
    initials: "H",
    rating: "4.3/5",
    color: "from-yellow-500 to-orange-500",
    icon: Users,
  },
  {
    title: "Technical Coding Interview",
    desc: "Sharpen your coding and problem-solving skills in languages like Java, C++, C#, Python, JavaScript, and TypeScript. Practice data structures, algorithms, system design, object-oriented principles, and competitive programming style challenges.",
    tag: "Technical",
    initials: "T",
    rating: "4.6/5",
    color: "from-purple-500 to-pink-500",
    icon: Code,
  },
];

export default cardsData;
