export interface Project {
  id: string;
  title: string;
  slug: string;
  summary: string;
  description: string;
  coverImage: string;
  tags: string[];
  githubUrl: string;
  demoUrl?: string;
  isFeatured: boolean;
}
