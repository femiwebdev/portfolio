export type Inline =
  | string
  | { em: string }
  | { strong: string }
  | { code: string }
  | { link: { href: string; text: string } };

export type Block =
  | { kind: 'p'; text: Inline[] }
  | { kind: 'h2'; text: string }
  | { kind: 'h3'; text: string }
  | { kind: 'ul'; items: Inline[][] }
  | { kind: 'quote'; text: Inline[] }
  | { kind: 'code'; code: string };

export interface Screen {
  src: string;
  alt: string;
  width: number;
  height: number;
  phone?: boolean;
}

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
  /** screenshots in /public/work; `phone` ones are shown in a row of phone frames */
  screens?: Screen[];
  metrics?: { v: string; l: string }[];
  stack?: string[];
  eyebrow?: string;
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
  /** where the post first appeared, e.g. dev.to; used as the canonical URL */
  original?: { name: string; url: string };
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
  /** logos: show whole on a mat instead of cropping */
  contain?: boolean;
  dark?: boolean;
}
