import "server-only";
import { list } from "@vercel/blob";

export type PhotographyPhoto = {
  url: string;
  pathname: string;
};

const PROJECT_SLUGS = [
  "japan2026"
] as const;

export type ProjectSlug = (typeof PROJECT_SLUGS)[number];

export function isProjectSlug(slug: string): slug is ProjectSlug {
  return PROJECT_SLUGS.some((project) => project === slug);
}

export async function getProjectPhotos(
  slug: ProjectSlug
): Promise<PhotographyPhoto[]> {

  const prefix = `${slug}/`;

  let cursor: string | undefined;
  const photos: PhotographyPhoto[] = [];

  do {
    const result = await list({
      prefix,
      limit: 1000,
      cursor,
    });

    photos.push(
      ...result.blobs
        .filter((blob) =>
          /\.(jpe?g|png|webp|avif)$/i.test(blob.pathname)
        )
        .map((blob) => ({
          url: blob.url,
          pathname: blob.pathname,
        }))
    );

    cursor = result.hasMore ? result.cursor : undefined;

  } while (cursor);

  return photos.sort((a, b) =>
    a.pathname.localeCompare(b.pathname, undefined, {
      numeric: true,
      sensitivity: "base",
    })
  );
}
