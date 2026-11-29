import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';
import { pillarIds } from './data/services';

const articleSchema = z.object({
  title: z.string(),
  description: z.string(),
  category: z.enum([
    'Software & Web Development',
    'Business Process Automation',
    'Cybersecurity',
    'IT Service Management',
    'Business Technology',
    'Velldot ERP',
  ]),
  pillar: z.enum([...pillarIds, 'business-technology', 'velldot']),
  readTime: z.string(),
  updated: z.coerce.date().optional(),
  sections: z.array(z.object({
    heading: z.string(),
    paragraphs: z.array(z.string()),
  })),
  takeaways: z.array(z.string()),
  relatedServices: z.array(z.string()),
  cta: z.string(),
  interest: z.string(),
});

const useCaseSchema = z.object({
  title: z.string(),
  description: z.string(),
  pillar: z.enum(pillarIds),
  problemId: z.string(),
  scenario: z.string(),
  challenge: z.string(),
  whyItMatters: z.string(),
  solution: z.string(),
  currentProcess: z.array(z.string()).length(4),
  futureProcess: z.array(z.string()).length(4),
  technologies: z.array(z.string()),
  benefits: z.array(z.string()),
  engagement: z.array(z.string()),
  relatedServices: z.array(z.string()),
  cta: z.string(),
  interest: z.string(),
});

export const collections = {
  articles: defineCollection({
    loader: glob({ pattern: '**/*.md', base: './src/content/articles' }),
    schema: articleSchema,
  }),
  useCases: defineCollection({
    loader: glob({ pattern: '**/*.md', base: './src/content/use-cases' }),
    schema: useCaseSchema,
  }),
};
