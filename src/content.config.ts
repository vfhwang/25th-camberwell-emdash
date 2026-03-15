import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const sections = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/sections' }),
  schema: z.object({
    title: z.string(),
    tagline: z.string().optional(),
    ageRange: z.string(),
    meetingDay: z.string().optional(),
    meetingTime: z.string().optional(),
    meetingLocation: z.string().optional(),
    contactEmail: z.string().optional(),
    showPhotos: z.boolean().default(false),
    joinImages: z.array(z.object({
      photo: z.string(),
      caption: z.string().optional(),
    })).optional(),
  }),
});

const pages = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/pages' }),
  schema: z.object({
    title: z.string(),
    showInNav: z.boolean().default(false),
  }),
});

const photos = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/photos' }),
  schema: z.object({
    title: z.string(),
    date: z.string().optional(),
    photo: z.string().optional(),
    link: z.string(),
    sections: z.array(z.enum(['cubs', 'scouts', 'explorers'])).optional(),
  }),
});

export const collections = { sections, pages, photos };
