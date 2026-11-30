export type Inline =
  | string
  | { em: string }
  | { code: string }
  | { link: { href: string; text: string } };

export type Block =
  | { kind: 'p'; text: Inline[] }
  | { kind: 'h2'; text: string }
  | { kind: 'code'; code: string };

export interface Project {
  slug: string;
  n: string;
  title: string;
  role: string;
  result: string;
  year?: string;
  scope?: string;
  summary?: string;
  problem?: string;
  contribution?: string;
  screens?: string[];
  metrics?: { v: string; l: string }[];
  stack?: string[];
  eyebrow?: string;
  /** public links: live site, source code */
  links?: { label: string; href: string }[];
}

export interface Post {
  slug: string;
  title: string;
  date: string;
  publishedAt: string;
  read: string;
  tag: string;
  intro?: string;
  body?: Block[];
}

export type DesignCategory = 'identity' | 'campaigns' | 'collateral';

export interface DesignPiece {
  slug: string;
  src: string;
  width: number;
  height: number;
  client: string;
  title: string;
  note: string;
  alt: string;
  category: DesignCategory;
  /** logos on transparent grounds sit "contained" on a mat instead of cropped */
  contain?: boolean;
  dark?: boolean;
}
