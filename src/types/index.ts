export interface Project {
  slug: string;
  title: string;
  category: string;
  audience?: string;
  platform: string;
  status: string;
  summary: string;
  highlights: string[];
  features: string[];
  stack: string[];
  playUrl: string;
}
