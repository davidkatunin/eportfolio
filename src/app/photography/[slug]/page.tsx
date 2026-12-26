import { notFound } from "next/navigation";
import {
  getProjectPhotos,
  isProjectSlug,
} from "@/lib/photography/getProjectPhotos";
import type { PhotographyPhoto } from "@/lib/photography/getProjectPhotos";

import ProjectGallery from "@/components/photography/PhotographyGallery";

export const revalidate = 300;

export default async function PhotographyProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  
  if (!isProjectSlug(slug)) {
    notFound();
  }

  let photos: PhotographyPhoto[];
  let loadError = false;

  try {
    photos = await getProjectPhotos(slug);
  } catch (error) {
    console.error(`Failed to load photography project "${slug}".`, error);
    photos = [];
    loadError = true;
  }

  return (
    <ProjectGallery
      projectSlug={slug}
      photos={photos}
      loadError={loadError}
    />
  );
}
