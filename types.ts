export interface SyllabusItem {
  topic: string;
}

export interface HandsOnItem {
  title: string;
  description: string;
}

export interface CourseLevel {
  id: number;
  title: string;
  subtitle: string;
  duration: string;
  description: string;
  syllabus: string[];
  handsOn: HandsOnItem[];
  image: string;
}

export interface StatItem {
  value: string;
  label: string;
  description?: string;
}