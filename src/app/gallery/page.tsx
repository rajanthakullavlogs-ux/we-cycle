import AnimatedSection from "@/components/AnimatedSection";
import Image from "next/image";
import { prisma } from "@/lib/db";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Photo Gallery | We-Cycle",
};

export default async function GalleryPage() {
  const images = await prisma.galleryItem.findMany({
    orderBy: { order: "asc" },
  });

  return (
    <div className="bg-surface min-h-screen">
      {/* Header */}
      <section className="bg-surface-container-low py-16 md:py-24 px-margin-mobile md:px-margin-desktop text-center border-b border-surface-variant">
        <AnimatedSection direction="up">
          <h1 className="font-display-lg text-display-lg-mobile md:text-display-lg text-primary sticker-text uppercase mb-6">
            Photo Gallery
          </h1>
          <p className="font-body-lg text-body-lg text-on-surface-variant max-w-3xl mx-auto leading-relaxed">
            Take a look inside the We-Cycle workshop. These photos capture the hard work of our volunteers and the joy of the community members we serve.
          </p>
        </AnimatedSection>
      </section>

      {/* Gallery Grid */}
      <section className="py-24 px-margin-mobile md:px-margin-desktop">
        <div className="max-w-container-max mx-auto">
          {images.length === 0 ? (
            <div className="text-center py-16 text-on-surface-variant">
              No gallery images found.
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
              {images.map((image, index) => (
                <AnimatedSection key={image.id} direction="up" delay={0.1 * (index % 3)}>
                  <div className="relative h-64 md:h-80 rounded-2xl overflow-hidden group shadow-sm border border-surface-variant bg-surface-container">
                    <Image
                      src={image.imageSrc}
                      alt={image.title}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent p-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <p className="text-white text-sm font-semibold">{image.title}</p>
                    </div>
                  </div>
                </AnimatedSection>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
