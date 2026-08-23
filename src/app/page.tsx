import AnimatedSection from "@/components/AnimatedSection";
import AnimatedCounter from "@/components/AnimatedCounter";
import Link from "next/link";
import Image from "next/image";
import ParallaxImage from "@/components/ParallaxImage";
import { prisma } from "@/lib/db";

export const dynamic = "force-dynamic";

export default async function Home() {
  let impactStats: Array<{ key: string; value: number; suffix?: string | null }> = [];
  let galleryItems: Array<{ id: string; title: string; imageSrc: string }> = [];
  let latestNews: Array<{ id: string; title: string; category: string; date: string; excerpt: string; image: string }> = [];

  try {
    [impactStats, galleryItems, latestNews] = await Promise.all([
      prisma.impactStat.findMany().catch(() => []),
      prisma.galleryItem.findMany({ orderBy: { order: "asc" }, take: 3 }).catch(() => []),
      prisma.newsArticle.findMany({ orderBy: { createdAt: "desc" }, take: 2 }).catch(() => []),
    ]);
  } catch {
    // Graceful fallback for initial serverless spin-up
  }

  const getStat = (key: string, fallbackVal: number, fallbackSuffix = "") => {
    const found = impactStats.find((s) => s.key === key);
    return {
      value: found ? found.value : fallbackVal,
      suffix: found && found.suffix ? found.suffix : fallbackSuffix,
    };
  };

  const bikesStat = getStat("bikes_refurbished", 500, "+");
  const volunteersStat = getStat("volunteer_hours", 1200, "+");
  const partnersStat = getStat("community_partners", 14);

  return (
    <>
      {/* Hero Section */}
      <section className="relative bg-surface py-16 md:py-32 overflow-hidden recycle-bg">
        <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <AnimatedSection direction="right" className="z-10">
            <span className="inline-block bg-tertiary-container text-on-tertiary font-label-btn text-label-btn px-4 py-1 rounded-full mb-6 transform -rotate-2">
              Ames, IA
            </span>
            <h1 className="font-display-lg text-headline-lg-mobile md:text-display-lg text-[#0098DA] sticker-text leading-tight mb-4">
              DID YOU KNOW...<br />
              <span className="text-on-surface text-opacity-90 text-headline-lg md:text-display-sm block mt-2 font-bold" style={{ textShadow: "none" }}>
                There Is a Space Dedicated to Rebuilding Lives, One Bike at a Time? 🚲
              </span>
            </h1>
            <p className="font-body-lg text-body-lg text-on-surface-variant mb-8 max-w-lg">
              Empowering our community by providing reliable transportation through recycled bicycles.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link href="/need-bike" className="font-label-btn text-label-btn bg-transparent border-2 border-[#0098DA] text-[#0098DA] px-8 py-3 rounded-full hover:bg-surface-container-low transition-colors duration-200 flex items-center justify-center gap-2">
                Need a Bike?
                <span className="material-symbols-outlined">pedal_bike</span>
              </Link>
              <Link href="/donate-bike" className="font-label-btn text-label-btn bg-[#0098DA] text-on-primary border-b-2 border-[#006C9C] px-8 py-3 rounded-full hover:bg-secondary-container transition-colors duration-200 shadow-sm flex items-center justify-center gap-2">
                Donate a Bike
                <span className="material-symbols-outlined">volunteer_activism</span>
              </Link>
            </div>
          </AnimatedSection>

          <AnimatedSection direction="left" className="relative z-10 flex justify-center">
            <div className="relative w-full aspect-[4/3] max-w-lg rounded-xl overflow-hidden shadow-[0_16px_32px_-16px_rgba(0,0,0,0.1)] border-t-4 border-[#0098DA] bg-white transform rotate-2">
              <ParallaxImage
                src="/hero-image.jpg"
                alt="Volunteers working on bicycles"
                className="w-full h-full"
              />
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Callout Banner */}
      <AnimatedSection direction="up" delay={0.2}>
        <section className="bg-[#0098DA] py-6 shadow-inner">
          <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop text-center">
            <p className="font-subheading text-subheading text-on-primary flex flex-col md:flex-row items-center justify-center gap-3">
              <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>
                info
              </span>
              <span>We are a volunteer-run workshop, <strong className="underline decoration-2">not a retail storefront</strong>. Check our open hours before visiting!</span>
            </p>
          </div>
        </section>
      </AnimatedSection>

      {/* Our Impact Section */}
      <section className="bg-surface py-24 border-b border-surface-variant">
        <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop text-center">
          <AnimatedSection direction="up">
            <h2 className="font-headline-lg text-headline-lg-mobile md:text-headline-lg text-primary sticker-text mb-4">OUR IMPACT</h2>
            <p className="font-body-lg text-body-lg text-on-surface-variant max-w-2xl mx-auto mb-16">
              Since our founding, we've been dedicated to getting Ames rolling. Here is what our amazing community has achieved together.
            </p>
          </AnimatedSection>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <AnimatedSection direction="up" delay={0.1}>
              <div className="bg-surface-container-lowest p-8 rounded-2xl shadow-sm border border-surface-variant transform hover:-translate-y-2 transition-transform duration-300">
                <span className="font-display-lg text-display-lg text-[#0098DA] block mb-2">
                  <AnimatedCounter end={bikesStat.value} suffix={bikesStat.suffix} />
                </span>
                <h3 className="font-subheading text-subheading text-on-surface mb-2">Bikes Refurbished</h3>
                <p className="font-body-md text-on-surface-variant">Saved from the landfill and given a second life on the road.</p>
              </div>
            </AnimatedSection>

            <AnimatedSection direction="up" delay={0.2}>
              <div className="bg-surface-container-lowest p-8 rounded-2xl shadow-sm border border-surface-variant transform hover:-translate-y-2 transition-transform duration-300">
                <span className="font-display-lg text-display-lg text-[#0098DA] block mb-2">
                  <AnimatedCounter end={volunteersStat.value} suffix={volunteersStat.suffix} />
                </span>
                <h3 className="font-subheading text-subheading text-on-surface mb-2">Volunteer Hours</h3>
                <p className="font-body-md text-on-surface-variant">Donated by passionate community members who want to give back.</p>
              </div>
            </AnimatedSection>

            <AnimatedSection direction="up" delay={0.3}>
              <div className="bg-surface-container-lowest p-8 rounded-2xl shadow-sm border border-surface-variant transform hover:-translate-y-2 transition-transform duration-300">
                <span className="font-display-lg text-display-lg text-[#0098DA] block mb-2">
                  <AnimatedCounter end={partnersStat.value} suffix={partnersStat.suffix} />
                </span>
                <h3 className="font-subheading text-subheading text-on-surface mb-2">Community Partners</h3>
                <p className="font-body-md text-on-surface-variant">Working together with local organizations to reach those in need.</p>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Photo Gallery */}
      <section className="bg-surface py-24 border-t border-surface-variant">
        <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop">
          <AnimatedSection direction="up" className="text-center mb-12">
            <h2 className="font-headline-lg-mobile md:font-headline-lg text-primary sticker-text uppercase mb-4">Our Community</h2>
            <p className="font-body-lg text-body-lg text-on-surface-variant max-w-2xl mx-auto">A glimpse into the people and the workshop that make We-Cycle possible.</p>
          </AnimatedSection>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 mb-12">
            {galleryItems.map((item, index) => (
              <AnimatedSection key={item.id} direction="up" delay={0.1 * (index + 1)}>
                <div className="relative h-64 md:h-80 rounded-2xl overflow-hidden group shadow-sm border border-surface-variant bg-surface-container">
                  <Image src={item.imageSrc} alt={item.title} fill className="object-cover group-hover:scale-105 transition-transform duration-500" />
                </div>
              </AnimatedSection>
            ))}
          </div>

          <AnimatedSection direction="up" delay={0.4} className="text-center">
            <Link href="/gallery" className="inline-flex items-center justify-center font-label-btn text-label-btn border-2 border-primary text-primary px-8 py-3 rounded-full hover:bg-surface-container-low transition-colors duration-200 group">
              View Full Gallery <span className="material-symbols-outlined ml-2 group-hover:translate-x-1 transition-transform">arrow_forward</span>
            </Link>
          </AnimatedSection>
        </div>
      </section>

      {/* News Teaser */}
      <section className="bg-surface-container-low py-24 recycle-bg">
        <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop">
          <div className="flex justify-between items-end mb-12">
            <AnimatedSection direction="left">
              <h2 className="font-headline-lg text-headline-lg-mobile md:text-headline-lg text-primary sticker-text">LATEST NEWS</h2>
            </AnimatedSection>
            <AnimatedSection direction="right">
              <Link href="/news" className="hidden md:inline-flex items-center justify-center font-label-btn text-label-btn border-2 border-primary text-primary px-6 py-2 rounded-full hover:bg-surface-container-low transition-colors duration-200 group">
                View all updates <span className="material-symbols-outlined ml-1 group-hover:translate-x-1 transition-transform">arrow_forward</span>
              </Link>
            </AnimatedSection>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {latestNews.map((article, index) => (
              <AnimatedSection key={article.id} direction="up" delay={0.1 * (index + 1)}>
                <div className="bg-white rounded-xl shadow-[0_16px_32px_-16px_rgba(0,0,0,0.1)] border-t-4 border-[#0098DA] overflow-hidden flex flex-col md:flex-row group h-full">
                  <div className="md:w-2/5 h-48 md:h-auto overflow-hidden">
                    <img
                      src={article.image}
                      alt={article.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <div className="p-6 md:w-3/5 flex flex-col justify-center">
                    <span className="inline-block bg-[#E0F2FE] text-[#006C9C] font-label-btn text-caption px-2 py-1 rounded-full mb-3 self-start">
                      {article.category}
                    </span>
                    <h3 className="font-subheading text-body-lg font-bold text-on-surface mb-2 line-clamp-2">{article.title}</h3>
                    <p className="font-body-md text-caption text-on-surface-variant mb-4 line-clamp-2">{article.excerpt}</p>
                    <span className="font-caption text-caption text-outline mt-auto">{article.date}</span>
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>

          <Link href="/news" className="md:hidden mt-8 w-full text-center inline-block font-label-btn text-label-btn text-primary border-2 border-primary rounded-full py-3 hover:bg-surface-container-low">
            View all updates
          </Link>
        </div>
      </section>
    </>
  );
}
