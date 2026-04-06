"use client";

import { useState } from "react";
import { MasonryPhotoAlbum } from "react-photo-album";
import "react-photo-album/masonry.css";
import Lightbox from "yet-another-react-lightbox";
import "yet-another-react-lightbox/styles.css";

// Optional plugins
import Zoom from "yet-another-react-lightbox/plugins/zoom";
import Thumbnails from "yet-another-react-lightbox/plugins/thumbnails";
import "yet-another-react-lightbox/plugins/thumbnails.css";

import { photos } from "@/data/photos";
import Image from "next/image";

export default function Gallery() {
  const [index, setIndex] = useState(-1);

  return (
    <div className="w-full max-w-[1200px] mx-auto px-4 py-10">
      <MasonryPhotoAlbum
        photos={photos}
        columns={(containerWidth) => {
          if (containerWidth < 640) return 1;
          if (containerWidth < 1024) return 2;
          return 3;
        }}
        spacing={20}
        onClick={({ index }) => setIndex(index)}
        render={{
          image: (imageProps, { photo, width, height }) => (
            <div
              style={{
                position: "relative",
                width: "100%",
                aspectRatio: `${width} / ${height}`,
              }}
              className="group overflow-hidden rounded-lg shadow-md hover:shadow-xl transition-all duration-300 cursor-pointer"
            >
              <Image
                fill
                src={photo.src}
                alt={imageProps.alt || photo.alt || ""}
                title={imageProps.title}
                sizes={imageProps.sizes}
                className="object-cover transition-transform duration-500 group-hover:scale-105"
                onClick={imageProps.onClick}
              />
              <div className="absolute inset-0 bg-[#3D0000]/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center pointer-events-none">
                <div className="border border-[#DBB579] p-2 transform scale-50 group-hover:scale-100 transition-transform duration-300">
                  <span className="text-[#DBB579] font-light text-sm tracking-widest uppercase">
                    Ver Foto
                  </span>
                </div>
              </div>
            </div>
          ),
        }}
      />

      <Lightbox
        slides={photos.map((p) => ({ src: p.src, width: p.width, height: p.height, alt: p.alt }))}
        open={index >= 0}
        index={index}
        close={() => setIndex(-1)}
        plugins={[Zoom, Thumbnails]}
      />
    </div>
  );
}
