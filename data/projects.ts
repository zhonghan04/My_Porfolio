import type { Project } from "@/types/project";

// 占位项目资料 — 阶段 3 之前先用这些，之后换成你真实的项目
export const projects: Project[] = [
  {
    id: "1",
    title: "Student Management System",
    slug: "student-management-system",
    summary: "A full-stack web app for managing student records, attendance, and grades.",
    description: `Built a full-stack student management system to handle CRUD operations on student data, attendance tracking, and grade reporting.

**Problem:** Manual spreadsheets were error-prone and hard to share across teachers.

**Solution:** Built a web app with role-based access — admins can manage all data, teachers can only update their own classes.

**What I learned:** How to design a relational database with foreign keys, and how to protect routes based on user roles.`,
    coverImage: "/placeholder-cover.jpg",
    tags: ["Next.js", "TypeScript", "PostgreSQL", "Tailwind CSS"],
    githubUrl: "https://github.com/zhonghan04",
    demoUrl: "",
    isFeatured: true,
  },
  {
    id: "2",
    title: "Weather Dashboard",
    slug: "weather-dashboard",
    summary: "Real-time weather app that shows current conditions and a 5-day forecast using OpenWeather API.",
    description: `A weather dashboard that fetches live weather data and displays it in a clean, responsive layout.

**Problem:** I wanted to practice calling external APIs and handling async data in React.

**Solution:** Used React with TypeScript, fetched data from OpenWeather API, and displayed it with loading and error states.

**What I learned:** How async/await works with fetch, how to handle API errors gracefully, and how to build reusable card components.`,
    coverImage: "/placeholder-cover.jpg",
    tags: ["React", "TypeScript", "REST API", "Tailwind CSS"],
    githubUrl: "https://github.com/zhonghan04",
    demoUrl: "",
    isFeatured: true,
  },
  {
    id: "3",
    title: "Task Manager App",
    slug: "task-manager-app",
    summary: "A simple to-do app with drag-and-drop task ordering, labels, and due dates.",
    description: `A task manager that lets users create, organise, and track tasks with labels and due dates.

**Problem:** Wanted a hands-on project to learn state management and local storage persistence.

**Solution:** Built with React and Context API for global state, and localStorage to persist tasks between sessions.

**What I learned:** The difference between local component state and global state, and why lifting state up matters.`,
    coverImage: "/placeholder-cover.jpg",
    tags: ["React", "JavaScript", "CSS"],
    githubUrl: "https://github.com/zhonghan04",
    demoUrl: "",
    isFeatured: false,
  },
];

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

export function getFeaturedProjects(): Project[] {
  return projects.filter((p) => p.isFeatured);
}

export function getAllTags(): string[] {
  const tagSet = new Set(projects.flatMap((p) => p.tags));
  return Array.from(tagSet).sort();
}
