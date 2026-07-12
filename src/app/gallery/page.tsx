import AnimatedSection from "@/components/AnimatedSection";
import Image from "next/image";

export default function GalleryPage() {
  const images = [
    { src: "/gallery/gallery-1.jpg", alt: "We-Cycle Workshop" },
    { src: "/gallery/gallery-2.jpg", alt: "Happy bike recipient" },
    { src: "/gallery/gallery-3.jpg", alt: "Community member with new bike" },
    { src: "/gallery/gallery-4.jpg", alt: "Happy bike recipient with green bike" },
    { src: "/gallery/gallery-5.jpg", alt: "Workshop repairs" },
    { src: "/gallery/gallery-6.jpg", alt: "Organized bikes in workshop" },
    { src: "/gallery/gallery-7.jpg", alt: "Vintage bikes ready for repair" },
    { src: "/gallery/gallery-8.jpg", alt: "Bike mechanic fixing a road bike" },
    { src: "/gallery/gallery-9.png", alt: "Happy community members with supplies" },
    { src: "/gallery/gallery-10.jpg", alt: "Happy girl with yellow bike" },
    { src: "/gallery/gallery-11.jpg", alt: "Couple showing off their new bikes" },
    { src: "/gallery/gallery-12.png", alt: "We-Cycle team at a community event" },
  ];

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
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
            {images.map((image, index) => (
              <AnimatedSection key={index} direction="up" delay={0.1 * (index % 3)}>
                <div className="relative h-64 md:h-80 rounded-2xl overflow-hidden group shadow-sm border border-surface-variant">
                  <Image 
                    src={image.src} 
                    alt={image.alt} 
                    fill 
                    className="object-cover group-hover:scale-105 transition-transform duration-500" 
                  />
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
