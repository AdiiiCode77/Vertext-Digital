import { Code, Smartphone, Palette, Brain, Cloud } from "lucide-react";

export const services = [
  {
    id: 1,
    title: "Web Development",
    description: "Custom web applications built with modern frameworks and best practices for scalability and performance.",
    icon: Code,
    features: ["React & Next.js", "Node.js Backend", "RESTful APIs", "Database Design"]
  },
  {
    id: 2,
    title: "Mobile Apps",
    description: "Native and cross-platform mobile applications that deliver exceptional user experiences on iOS and Android.",
    icon: Smartphone,
    features: ["React Native", "iOS & Android", "Push Notifications", "App Store Deployment"]
  },
  {
    id: 3,
    title: "UI/UX Design",
    description: "Beautiful, intuitive interfaces designed with user-centered principles and modern design systems.",
    icon: Palette,
    features: ["User Research", "Wireframing", "Prototyping", "Design Systems"]
  },
  {
    id: 4,
    title: "AI Solutions",
    description: "Intelligent automation and machine learning solutions to transform your business processes.",
    icon: Brain,
    features: ["Machine Learning", "NLP & Computer Vision", "Predictive Analytics", "AI Integration"]
  },
  {
    id: 5,
    title: "Cloud & DevOps",
    description: "Scalable cloud infrastructure and CI/CD pipelines for seamless deployment and operations.",
    icon: Cloud,
    features: ["AWS & Azure", "Docker & Kubernetes", "CI/CD Pipelines", "Monitoring & Logging"]
  }
];
