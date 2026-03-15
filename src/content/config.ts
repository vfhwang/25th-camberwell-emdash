import { defineCollection, z } from 'astro:content';

const sectionPageSchema = z.object({
  title: z.string(),
  tagline: z.string().optional(),
  ageRange: z.string().optional(),
  meetingDay: z.string().optional(),
  meetingTime: z.string().optional(),
  meetingLocation: z.string().optional(),
  contactEmail: z.string().optional(),
  showPhotos: z.boolean().optional(),
  joinImages: z.array(z.object({
    photo: z.string(),
    caption: z.string().optional(),
  })).optional(),
  showInNav: z.boolean().optional(),
  _template: z.string().optional(),
});

const makeSectionCollection = () => defineCollection({ type: 'content', schema: sectionPageSchema });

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
    title: z.string(),
    date: z.string().optional(),
    photo: z.string().optional(),
    link: z.string(),
    sections: z.array(z.enum(['cubs', 'scouts', 'explorers'])).optional(),
  }),
});

export const collections = {
  cubs: makeSectionCollection(),
  scouts: makeSectionCollection(),
  explorers: makeSectionCollection(),
  pages,
  photos,
};
