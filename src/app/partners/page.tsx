import AnimatedSection from "@/components/AnimatedSection";
import Link from "next/link";
import { prisma } from "@/lib/db";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Our Partner Agencies | We-Cycle",
};

export default async function Partners() {
  let groupedAgencies: Array<{ id: string; name: string; description: string | null; partners: Array<{ id: string; name: string; subtitle: string | null; tag: string; icon: string }> }> = [];

  try {
    groupedAgencies = await prisma.partnerCategory.findMany({
      include: {
        partners: {
          orderBy: { createdAt: "asc" },
        },
      },
      orderBy: { order: "asc" },
    });
  } catch {
    groupedAgencies = [];
  }

  const totalPartners = groupedAgencies.reduce((sum, cat) => sum + cat.partners.length, 0);

  return (
    <div className="flex-grow w-full pb-24 min-h-screen">
      {/* Hero Section */}
      <div className="px-margin-mobile md:px-margin-desktop pt-12 pb-16">
        <AnimatedSection direction="up" className="max-w-4xl mx-auto text-center flex flex-col items-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-surface-container rounded-full mb-8">
            <span className="material-symbols-outlined text-secondary text-sm" style={{ fontVariationSettings: "'FILL' 1" }}>
              hub
            </span>
            <span className="font-label-btn text-caption text-on-surface-variant uppercase tracking-widest">
              The We-Cycle Network
            </span>
          </div>

          <h1 className="font-display-lg text-display-lg md:text-[72px] md:leading-[80px] text-primary mb-6 uppercase sticker-text mx-auto">
            Empowering the community, <br className="hidden md:block" />
            <span className="text-secondary">together.</span>
          </h1>

          <p className="font-body-lg text-body-lg text-on-surface-variant md:text-[20px] md:leading-[32px] max-w-2xl mx-auto">
            Bicycles change lives, but we don't do it alone. We rely on a trusted network of {totalPartners} local organizations in Ames to identify those in greatest need of reliable transportation.
          </p>
        </AnimatedSection>
      </div>

      {/* Categorized Agencies */}
      <div className="px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto space-y-24 md:space-y-32">
        {groupedAgencies.map((group) => (
          <section key={group.id} className="relative">
            <div className="flex flex-col lg:flex-row gap-12 lg:gap-24">
              {/* Category Sticky Header */}
              <div className="lg:w-1/3">
                <AnimatedSection direction="left" className="sticky top-32">
                  <h2 className="font-headline-lg text-[32px] md:text-[40px] leading-tight text-on-surface mb-4">
                    {group.name}
                  </h2>
                  <div className="w-16 h-1 bg-secondary mb-6 rounded-full"></div>
                  <p className="font-body-md text-body-md text-on-surface-variant text-lg leading-relaxed">
                    {group.description}
                  </p>
                </AnimatedSection>
              </div>

              {/* Cards Grid */}
              <div className="lg:w-2/3 grid grid-cols-1 sm:grid-cols-2 gap-6">
                {group.partners.map((agency, index) => (
                  <AnimatedSection direction="up" delay={index * 0.1} key={agency.id}>
                    <div className="bg-surface hover:bg-surface-container-lowest border-2 border-surface-variant hover:border-primary rounded-2xl p-6 transition-all duration-300 group flex flex-col h-full shadow-sm hover:shadow-md cursor-default">
                      <div className="flex items-start gap-4 mb-4">
                        <div className="w-12 h-12 rounded-xl bg-secondary-fixed text-primary flex items-center justify-center shrink-0 group-hover:scale-110 group-hover:-rotate-3 transition-transform duration-300">
                          <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>
                            {agency.icon}
                          </span>
                        </div>
                        <div className="pt-1">
                          <h3 className="font-subheading text-[20px] leading-tight text-on-surface group-hover:text-primary transition-colors">
                            {agency.name}
                          </h3>
                          {agency.subtitle && (
                            <p className="font-body-md text-caption text-outline italic mt-1">{agency.subtitle}</p>
                          )}
                        </div>
                      </div>
                      <div className="mt-auto pt-6 flex justify-end">
                        <span className="font-label-btn text-[12px] uppercase tracking-widest text-on-surface-variant group-hover:text-secondary transition-colors">
                          {agency.tag}
                        </span>
                      </div>
                    </div>
                  </AnimatedSection>
                ))}
              </div>
            </div>
          </section>
        ))}
      </div>

      {/* Modern CTA Section */}
      <div className="px-margin-mobile md:px-margin-desktop mt-32 max-w-container-max mx-auto">
        <AnimatedSection direction="up">
          <div className="bg-primary text-white rounded-3xl p-12 md:p-20 text-center relative overflow-hidden">
            <div className="relative z-10 max-w-2xl mx-auto">
              <span className="material-symbols-outlined text-6xl text-secondary-fixed mb-6" style={{ fontVariationSettings: "'FILL' 1" }}>
                handshake
              </span>
              <h2 className="font-display-lg text-headline-lg-mobile md:text-[56px] leading-tight mb-6">Become a Partner</h2>
              <p className="font-body-lg text-body-lg md:text-[20px] text-white/90 mb-10">
                Are you a local community organization interested in referring clients to We-Cycle? Let's build a stronger Ames together.
              </p>
              <Link
                href="/contact"
                className="bg-white text-primary hover:bg-secondary-fixed border-b-4 border-surface-variant hover:border-secondary-fixed-dim px-10 py-4 rounded-full font-label-btn text-[18px] transition-all inline-flex items-center gap-2 active:border-b-0 active:translate-y-1"
              >
                Start the Conversation
                <span className="material-symbols-outlined">arrow_forward</span>
              </Link>
            </div>
          </div>
        </AnimatedSection>
      </div>
    </div>
  );
}
