import { z } from 'zod';

const Link = z.object({ href: z.string(), label: z.string() });

const Content = z.object({
  meta: z.object({
    lang: z.enum(['en', 'it']),
    title: z.string(),
    description: z.string(),
    ogImage: z.string(),
  }),
  brand: z.object({ wordmark: z.string(), name: z.string() }),
  nav: z.array(z.object({ id: z.string(), label: z.string() })),
  hero: z.object({
    eyebrow: z.string(),
    title: z.string(),
    lead: z.string(),
    sub: z.string(),
    primaryCta: z.string(),
    secondaryCta: z.string(),
  }),
  about: z.object({
    label: z.string(),
    paragraphs: z.array(z.string()),
  }),
  principles: z.object({
    label: z.string(),
    items: z.array(z.object({ title: z.string(), body: z.string() })),
  }),
  tools: z.object({
    label: z.string(),
    rows: z.array(z.object({ area: z.string(), items: z.string() })),
  }),
  timeline: z.object({
    label: z.string(),
    items: z.array(
      z.object({
        when: z.string(),
        company: z.string(),
        role: z.string(),
        what: z.string(),
      })
    ),
  }),
  outside: z.object({
    label: z.string(),
    items: z.array(
      z.object({
        title: z.string(),
        body: z.string(),
        link: Link.optional(),
      })
    ),
  }),
  contact: z.object({
    label: z.string(),
    title: z.string(),
    body: z.string(),
    aside: z.array(z.string()),
  }),
  links: z.object({
    email: z.string(),
    github: Link,
    linkedin: Link,
  }),
  footer: z.object({ line: z.string() }),
});

export type Content = z.infer<typeof Content>;

export function validateContent(data: unknown): Content {
  return Content.parse(data);
}
