import { defineCollection } from 'astro:content';
import { glob, file } from 'astro/loaders';
import { z } from 'astro/zod';

const ratingsTotal = defineCollection({
  loader: file('src/content/reactionstotal/ratingstotal.json'),
  schema: z.object({
    attendance: z.number(),
    returns: z.number(),
    excellent: z.number(),
    good: z.number(),
    average: z.number(),
    disappointing: z.number(),
    awful: z.number(),
    ratingsAverage: z.number(),
  }),
});

const pastRatings = defineCollection({
  loader: file('src/content/pastreactions/reactions.json'),
  schema: z.array(
    z.object({
      title: z.string(),
      films: z.array(
        z.object({
          title: z.string(),
          attendance: z.string(),
          reactionsReturned: z.string(),
          fiveStars: z.string(),
          fourStars: z.string(),
          threeStars: z.string(),
          twoStars: z.string(),
          oneStars: z.string(),
          percentageTotal: z.string(),
        }),
      ),
    }),
  ),
});

const filmsHistory = defineCollection({
  loader: file('src/content/filmhistory/history.json'),
  schema: z.array(
    z.object({
      Dateshown: z.union([z.string(), z.number()]),
      Title: z.string(),
      Director: z.string(),
      Year: z.union([z.string(), z.number()]).nullish(),
      Country: z.string(),
    }),
  ),
});

const films = defineCollection({
  loader: glob({ pattern: '**/*.mdx', base: './src/content/films' }),
  schema: z.object({
    title: z.string(),
    filmOriginalTitle: z.string().nullish(),
    country: z.string(),
    releaseDate: z.number(),
    duration: z.string(),
    certificate: z.string(),
    viewingDate: z.coerce.date(),
    locationShowing: z.string(),
    trailerLink: z.url(),
    reviewsLink: z.url(),
    filmImage: z.string(),
    posterImage: z.string(),
    attendance: z.coerce.number().optional(),
    returns: z.coerce.number().optional(),
    excellent: z.coerce.number().optional(),
    good: z.coerce.number().optional(),
    average: z.coerce.number().optional(),
    disappointing: z.coerce.number().optional(),
    awful: z.coerce.number().optional(),
    ratingsAverage: z.coerce.number().optional(),
    genreName: z.string(),
    taglink: z.string(),
    pdfLink: z.string(),
    directorsWriters: z.string(),
    cast: z.string(),
    frontPageSnippet: z.string(),
    synopsis: z.string(),
  }),
});

export const collections = {
  ratingsTotal,
  pastRatings,
  films,
  filmsHistory,
};
