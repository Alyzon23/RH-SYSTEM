export enum ProjectType {
  APP = 'APP',
  WEBSITE = 'WEBSITE',
  GAME = 'GAME'
}

export interface Project {
  id: string;
  title: string;
  description: string;
  type: ProjectType;
  technologies: string[];
  imageUrl?: string;
  demoUrl?: string;
  githubUrl?: string;
  isActive?: boolean;
  startDate?: string;
  endDate?: string;
  createdAt?: string;
}

export interface CreateProjectRequest {
  title: string;
  description: string;
  type: ProjectType;
  technologies: string[];
  imageUrl?: string;
  demoUrl?: string;
  githubUrl?: string;
  startDate?: string;
  endDate?: string;
}

export interface UpdateProjectRequest {
  title?: string;
  description?: string;
  type?: ProjectType;
  technologies?: string[];
  imageUrl?: string;
  demoUrl?: string;
  githubUrl?: string;
  isActive?: boolean;
  startDate?: string;
  endDate?: string;
}
