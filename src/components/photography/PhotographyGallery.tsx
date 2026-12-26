"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import type { PhotographyPhoto } from "@/lib/photography/getProjectPhotos";

type Props = {
  projectSlug: string;
  photos: PhotographyPhoto[];
  loadError?: boolean;
};

const INSTAGRAM_URL = "https://www.instagram.com/dova.visuals/";

export default function ProjectGallery({
  projectSlug,
  photos,
  loadError = false,
}: Props) {
  const galleryRef = useRef<HTMLElement>(null);
  const [failedPhotos, setFailedPhotos] = useState<Set<string>>(
    () => new Set()
  );
  const availablePhotos = photos.filter(
    (photo) => !failedPhotos.has(photo.pathname)
  );

  useEffect(() => {
    const failedPaths = Array.from(
      galleryRef.current?.querySelectorAll<HTMLImageElement>(
        "img[data-photo-pathname]"
      ) ?? []
    )
      .filter((image) => image.complete && image.naturalWidth === 0)
      .map((image) => image.dataset.photoPathname)
      .filter((pathname): pathname is string => Boolean(pathname));

    if (failedPaths.length > 0) {
      setFailedPhotos((current) => new Set([...current, ...failedPaths]));
    }
  }, []);

  return (
    <section ref={galleryRef} className="w-full px-6 py-8">
      <div className="mb-8">
        <p className="text-xs uppercase tracking-[0.3em] text-[#00f5ff]">
          Photography / {projectSlug}
        </p>

        <h1 className="mt-3 text-3xl font-light capitalize">
          {projectSlug.replaceAll("-", " ")}
        </h1>

        {availablePhotos.length > 0 && (
          <p className="mt-2 text-sm text-gray-400">
            {availablePhotos.length} photographs
          </p>
        )}
      </div>

      {availablePhotos.length === 0 ? (
        <p className="text-gray-400">
          {loadError
            ? "This gallery is temporarily unavailable. Please try again later, or view my photos on "
            : "Sorry, these photos could not be loaded. You can view them on "}
          <a
            href={INSTAGRAM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#00f5ff] hover:text-[#00c0cc]"
          >
            Instagram
          </a>
          .
        </p>
      ) : (
        <div className="columns-1 sm:columns-2 xl:columns-3 gap-4">
          {availablePhotos.map((photo) => (
            <div
              key={photo.pathname}
              className="mb-4 break-inside-avoid overflow-hidden"
            >
              <img
                src={photo.url}
                data-photo-pathname={photo.pathname}
                alt={`${projectSlug} photography`}
                loading="lazy"
                decoding="async"
                className="block h-auto w-full"
                onError={() =>
                  setFailedPhotos((current) =>
                    new Set(current).add(photo.pathname)
                  )
                }
              />
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
