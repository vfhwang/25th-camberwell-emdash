import { defineCollection, z } from 'astro:content';

const imageArray = z.array(z.object({
  photo: z.string(),
  caption: z.string().optional(),
})).optional();

const join = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    tagline: z.string().optional(),
    meetingDay: z.string().optional(),
    meetingTime: z.string().optional(),
    meetingLocation: z.string().optional(),
    showPhotos: z.boolean().optional(),
    showContactForm: z.boolean().optional(),
    contactFormHeading: z.string().optional(),
    joinImages: imageArray,
  }),
});

const pages = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    section: z.enum(['main', 'cubs', 'scouts', 'explorers']).default('main'),
    showContactForm: z.boolean().optional(),
    contactFormHeading: z.string().optional(),
    tableOfContents: z.boolean().optional(),
    images: imageArray,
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
  join,
  pages,
  photos,
};
