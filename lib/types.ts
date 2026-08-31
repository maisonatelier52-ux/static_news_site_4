export interface Article {
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  category: string;
  date: string;
  image: string;
  authorId: number;
  published: boolean;
  keywords?: string[];
}

export interface Author {
  id: number;
  name: string;
  slug: string;
  photo: string;
  bio: string;
  twitter?: string;
  medium?: string;
  quora?: string;
  reddit?: string;
}

export interface DataShape {
  authors: Author[];
  articles: Article[];
}
