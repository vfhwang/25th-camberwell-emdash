import { defineCollection, z } from 'astro:content';

const sections = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    tagline: z.string().optional(),
    ageRange: z.string(),
    meetingDay: z.string().optional(),
    meetingTime: z.string().optional(),
    meetingLocation: z.string().optional(),
    contactEmail: z.string().optional(),
  }),
});

const pages = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    showInNav: z.boolean().default(false),
  }),
});

const photos = defineCollection({
  type: 'content',
  schema: z.object({
    items: z.array(z.object({
      title: z.string(),
      photo: z.string().optional(),
      link: z.string(),
      sections: z.array(z.enum(['cubs', 'scouts', 'explorers'])).optional(),
    })).default([]),
  }),
});

export const collections = { sections, pages, photos };
