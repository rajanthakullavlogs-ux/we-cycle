import AnimatedSection from "@/components/AnimatedSection";
import AnimatedCounter from "@/components/AnimatedCounter";
import { prisma } from "@/lib/db";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "We-Cycle | Our Story",
};

export default async function About() {
  const impactStats = await prisma.impactStat.findMany();

  const getStat = (key: string, fallbackVal: number, fallbackSuffix = "") => {
    const found = impactStats.find((s) => s.key === key);
    return {
      value: found ? found.value : fallbackVal,
      suffix: found && found.suffix ? found.suffix : fallbackSuffix,
    };
  };

  const bikesStat = getStat("bikes_refurbished", 500, "+");
  const partnersStat = getStat("community_partners", 14);
  const volunteersStat = getStat("volunteer_hours", 1200, "+");
  const yearsStat = getStat("years_running", 10);

  return (
    <div className="relative w-full overflow-hidden pb-margin-desktop">
      {/* Hero Section */}
      <section className="relative pt-12 pb-24 px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto">
        <AnimatedSection direction="up" className="flex flex-col items-center text-center max-w-3xl mx-auto mb-16">
          <div className="inline-block bg-secondary-fixed text-on-secondary-fixed font-label-btn text-label-btn px-4 py-1 rounded-full mb-6 border border-outline-variant">
            OUR HISTORY
          </div>
          <h1 className="font-headline-lg-mobile md:font-headline-lg text-headline-lg-mobile md:text-headline-lg text-primary sticker-text mb-8 uppercase">
            Our Story
          </h1>
          <p className="font-body-lg text-body-lg text-on-surface-variant">
            Founded in 2015 by Val Nehls, We-Cycle grew from a simple idea in a garage to a community-driven movement dedicated to empowering the Ames and ISU communities through the power of the bicycle.
          </p>
        </AnimatedSection>

        <AnimatedSection direction="up" delay={0.2}>
          <div className="relative w-full rounded-2xl overflow-hidden shadow-xl border-4 border-surface-container-highest group">
            <div className="absolute inset-0 bg-primary/20 mix-blend-multiply z-10"></div>
            <img
              alt="We-Cycle community photo with volunteers and bikes outside their workshop"
              className="w-full h-auto object-cover md:h-[600px] object-center group-hover:scale-105 transition-transform duration-700"
              src="/about-image.jpg"
            />
            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-8 z-20">
              <p className="text-on-primary font-body-md text-body-md opacity-90">The We-Cycle Community, 2023.</p>
            </div>
          </div>
        </AnimatedSection>
      </section>

      {/* Mission Pull Quote */}
      <AnimatedSection direction="up">
        <section className="bg-primary text-on-primary py-24 px-margin-mobile md:px-margin-desktop relative recycle-bg">
          <div className="max-w-4xl mx-auto text-center relative z-10">
            <span className="material-symbols-outlined text-6xl text-secondary-container mb-6 opacity-80" style={{ fontVariationSettings: "'FILL' 1" }}>
              format_quote
            </span>
            <h2 className="font-subheading text-subheading md:text-[40px] md:leading-[52px] font-bold tracking-wide">
              To responsibly and safely redistribute used and refurbished bicycles to homeless or at-risk members of the community.
            </h2>
            <div className="w-24 h-1 bg-secondary-container mx-auto mt-12 rounded-full"></div>
          </div>
        </section>
      </AnimatedSection>

      {/* Equity Statement */}
      <AnimatedSection direction="up" delay={0.2}>
        <section className="bg-surface-container-low py-24 px-margin-mobile md:px-margin-desktop">
          <div className="max-w-4xl mx-auto text-center relative z-10">
            <h2 className="font-headline-lg-mobile md:font-headline-lg text-headline-lg-mobile md:text-headline-lg text-primary sticker-text uppercase mb-8">
              Equity Statement
            </h2>
            <p className="font-body-lg text-body-lg text-on-surface-variant leading-relaxed">
              We at We-Cycle recognize that the prevalence of homelessness is as diverse as any community and can impact anyone at any time. In order to provide the most efficient services, we allow those we serve the dignity of self-reporting their needs, and we respond accordingly. In addition, We-Cycle welcomes anyone expressing an interest in volunteerism with us, as we recognize the value each individual adds to our community.
            </p>
          </div>
        </section>
      </AnimatedSection>

      {/* How We Operate */}
      <section className="py-24 px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto">
        <AnimatedSection direction="up">
          <div className="bg-surface-container-low border-l-8 border-error rounded-xl p-8 md:p-12 shadow-[0_16px_32px_-8px_rgba(0,0,0,0.1)] relative overflow-hidden">
            <div className="absolute top-0 right-0 p-8 opacity-10">
              <span className="material-symbols-outlined text-9xl">info</span>
            </div>
            <h3 className="font-headline-lg-mobile md:font-[32px] md:leading-[40px] text-headline-lg-mobile text-error sticker-text mb-6 uppercase">
              How We Operate
            </h3>
            <p className="font-body-lg text-body-lg text-on-surface mb-8 font-bold border-b border-outline-variant pb-6">
              We are not a public retail storefront, a general "free bike scheme," or a delivery service.
            </p>
            <div className="grid md:grid-cols-2 gap-12">
              <AnimatedSection direction="left" delay={0.1}>
                <h4 className="font-subheading text-subheading text-primary mb-4 flex items-center">
                  <span className="material-symbols-outlined mr-2 text-secondary-container">handshake</span>
                  Referral-Based Model
                </h4>
                <p className="font-body-md text-body-md text-on-surface-variant">
                  We operate strictly on a referral basis. We partner directly with local social service agencies, shelters, and community organizations in Ames who identify individuals in genuine need of reliable transportation.
                </p>
              </AnimatedSection>
              <AnimatedSection direction="right" delay={0.2}>
                <h4 className="font-subheading text-subheading text-primary mb-4 flex items-center">
                  <span className="material-symbols-outlined mr-2 text-secondary-container">location_city</span>
                  Community Focus
                </h4>
                <p className="font-body-md text-body-md text-on-surface-variant">
                  Our efforts are intensely focused on the Ames and Iowa State University (ISU) community. By keeping our scope local, we ensure our resources directly impact our immediate neighbors facing transportation insecurity.
                </p>
              </AnimatedSection>
            </div>
          </div>
        </AnimatedSection>
      </section>

      {/* Impact Stats */}
      <AnimatedSection direction="up">
        <section className="bg-secondary-fixed text-on-secondary-fixed py-20 px-margin-mobile md:px-margin-desktop mt-12 relative overflow-hidden">
          <div className="max-w-container-max mx-auto relative z-10">
            <h2 className="font-headline-lg-mobile md:font-headline-lg text-headline-lg-mobile md:text-headline-lg text-primary text-center uppercase mb-12">
              Our Impact
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
              <AnimatedSection direction="up" delay={0.1}>
                <div className="text-5xl md:text-7xl font-display-lg text-primary mb-2">
                  <AnimatedCounter end={bikesStat.value} suffix={bikesStat.suffix} />
                </div>
                <div className="font-subheading text-subheading text-on-secondary-fixed-variant">Bikes Donated</div>
              </AnimatedSection>
              <AnimatedSection direction="up" delay={0.2}>
                <div className="text-5xl md:text-7xl font-display-lg text-primary mb-2">
                  <AnimatedCounter end={partnersStat.value} suffix={partnersStat.suffix} />
                </div>
                <div className="font-subheading text-subheading text-on-secondary-fixed-variant">Partner Agencies</div>
              </AnimatedSection>
              <AnimatedSection direction="up" delay={0.3}>
                <div className="text-5xl md:text-7xl font-display-lg text-primary mb-2">
                  <AnimatedCounter end={volunteersStat.value} suffix={volunteersStat.suffix} />
                </div>
                <div className="font-subheading text-subheading text-on-secondary-fixed-variant">Volunteer Hours</div>
              </AnimatedSection>
              <AnimatedSection direction="up" delay={0.4}>
                <div className="text-5xl md:text-7xl font-display-lg text-primary mb-2">
                  <AnimatedCounter end={yearsStat.value} suffix={yearsStat.suffix} />
                </div>
                <div className="font-subheading text-subheading text-on-secondary-fixed-variant">Years Running</div>
              </AnimatedSection>
            </div>
          </div>
        </section>
      </AnimatedSection>
    </div>
  );
}
