import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

// Field names here must match .pages.yml exactly.

// Fields shared by every collection.
const common = {
  title: z.string(),
  slug: z.string().optional(),
  description: z.string(),
  seoTitle: z.string().optional(),
  seoDescription: z.string().optional(),
  draft: z.boolean().default(false),
  needsVerification: z.boolean().default(false),
  publishedAt: z.coerce.date().default(() => new Date()),
};

const difficulty = z.enum(['Beginner', 'Intermediate', 'Advanced']);

// The CMS sends an empty string for an empty text box. Treat it as "not set".
const emptyToUndefined = (v: unknown) => (typeof v === 'string' && v.trim() === '' ? undefined : v);
const optionalString = z.preprocess(emptyToUndefined, z.string().optional());

const components = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/components' }),
  schema: z.object({
    ...common,
    category: z.enum([
      'Microcontrollers',
      'Sensors',
      'Communication Modules',
      'Motor Drivers',
      'Power Modules',
      'Displays',
      'Passive Components',
    ]),
    difficulty,
    thumbnail: z.string().default('/images/placeholder.svg'),
    thumbnailAlt: z.string().default(''),
    priceRange: optionalString,
    specifications: z.array(z.object({ label: z.string(), value: z.string() })).default([]),
    applications: z.array(z.string()).default([]),
    relatedProjects: z.array(z.string()).default([]),
  }),
});

const projects = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/projects' }),
  schema: z.object({
    ...common,
    difficulty,
    estimatedTime: z.string(),
    estimatedBudget: optionalString,
    thumbnail: z.string().default('/images/placeholder.svg'),
    thumbnailAlt: z.string().default(''),
    requiredComponents: z.array(z.string()).default([]),
    circuitDiagram: optionalString,
    circuitDiagramAlt: z.string().default(''),
    workingPrinciple: optionalString,
    wiringInstructions: z.array(z.string()).default([]),
    steps: z.array(z.object({ title: z.string(), text: z.string() })).default([]),
    sourceCode: optionalString,
    sourceLanguage: z.string().default('cpp'),
    expectedOutput: optionalString,
    troubleshooting: z.array(z.object({ problem: z.string(), solution: z.string() })).default([]),
  }),
});

const resources = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/resources' }),
  schema: z.object({
    ...common,
    category: z.string(),
    thumbnail: z.string().default('/images/placeholder.svg'),
    thumbnailAlt: z.string().default(''),
    pdfFile: optionalString,
    relatedComponents: z.array(z.string()).default([]),
    relatedProjects: z.array(z.string()).default([]),
  }),
});

const learningPacks = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/learning-packs' }),
  schema: z.object({
    ...common,
    coverImage: z.string().default('/images/placeholder.svg'),
    coverAlt: z.string().default(''),
    price: z.number().nonnegative(),
    currency: z.string().length(3).default('USD'),
    gumroadUrl: z.preprocess(
      emptyToUndefined,
      z.string().url().startsWith('https://', 'Gumroad URL must start with https://').optional(),
    ),
    category: optionalString,
    learningObjectives: z.array(z.string()).default([]),
    whatsIncluded: z.array(z.string()).default([]),
    previewImages: z.array(z.string()).default([]),
  }),
});

export const collections = {
  components,
  projects,
  resources,
  'learning-packs': learningPacks,
};
