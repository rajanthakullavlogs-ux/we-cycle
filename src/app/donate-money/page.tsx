import AnimatedSection from "@/components/AnimatedSection";
import Link from "next/link";

export const metadata = {
  title: "Give Financially | We-Cycle",
};

export default function DonateMoney() {
  return (
    <div className="relative w-full overflow-hidden pb-margin-desktop">
      {/* Background Motif */}
      <div className="fixed inset-0 w-full h-full z-[-1] opacity-5 pointer-events-none"
        style={{
          backgroundImage: "url('data:image/svg+xml;utf8,<svg width=\"100\" height=\"100\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"%2300628e\" stroke-width=\"1\" stroke-linecap=\"round\" stroke-linejoin=\"round\" xmlns=\"http://www.w3.org/2000/svg\"><circle cx=\"12\" cy=\"12\" r=\"10\"/><path d=\"M12 2v20M2 12h20M4.93 4.93l14.14 14.14M4.93 19.07L19.07 4.93\"/></svg>')",
          backgroundRepeat: "repeat",
        }}
      ></div>

      <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop py-12 md:py-24">
        {/* Header Section */}
        <AnimatedSection direction="up" className="mb-16 md:mb-24 text-center max-w-3xl mx-auto">
          <h1 className="font-display-lg text-headline-lg-mobile md:text-display-lg text-primary shadow-[2px_2px_0_#00628e,4px_4px_0_#1b1b1d] mb-6">
            Support Our Mission Financially
          </h1>
          <p className="font-body-lg text-body-lg text-on-surface-variant mt-8">
            Your financial contributions keep our gears turning. We rely on community support to maintain our community workshop, purchase necessary tools, and keep our programs free and accessible. Every dollar helps us put more people on bikes.
          </p>
        </AnimatedSection>

        {/* Donation Cards Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-gutter">
          {/* Venmo Card */}
          <AnimatedSection direction="up" delay={0.1}>
            <div className="bg-surface-container-lowest rounded-xl p-8 shadow-[0_4px_16px_rgba(0,0,0,0.1)] border-t-4 border-[#008CFF] flex flex-col items-center text-center group hover:-translate-y-2 transition-transform duration-300 h-full">
              <div className="w-20 h-20 bg-[#008CFF]/10 rounded-full flex items-center justify-center mb-6">
                <span className="material-symbols-outlined text-4xl text-[#008CFF]" style={{ fontVariationSettings: "'FILL' 0" }}>payments</span>
              </div>
              <h2 className="font-subheading text-subheading text-on-surface mb-4">Venmo</h2>
              <p className="font-body-md text-body-md text-on-surface-variant mb-8 flex-grow">
                The quickest way to pitch in. Send funds directly to our community account to help buy tubes, cables, and grease.
              </p>
              <a 
                href="https://venmo.com/u/wecyclecommunity" 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-full py-3 bg-[#008CFF] text-white font-label-btn text-label-btn rounded-full hover:bg-[#0074D9] transition-colors border-b-2 border-[#005bb5]"
              >
                @wecyclecommunity
              </a>
            </div>
          </AnimatedSection>

          {/* Facebook Card */}
          <AnimatedSection direction="up" delay={0.2}>
            <div className="bg-surface-container-lowest rounded-xl p-8 shadow-[0_4px_16px_rgba(0,0,0,0.1)] border-t-4 border-primary flex flex-col items-center text-center group hover:-translate-y-2 transition-transform duration-300 md:translate-y-8 h-full">
              <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mb-6">
                <span className="material-symbols-outlined text-4xl text-primary" style={{ fontVariationSettings: "'FILL' 0" }}>thumb_up</span>
              </div>
              <h2 className="font-subheading text-subheading text-on-surface mb-4">Facebook Fundraiser</h2>
              <p className="font-body-md text-body-md text-on-surface-variant mb-8 flex-grow">
                Host a birthday fundraiser or donate directly through our page. It's a great way to spread the word to your network.
              </p>
              <a href="https://www.facebook.com/wecycle.community/" target="_blank" rel="noopener noreferrer" className="w-full block py-3 border-2 border-primary text-primary font-label-btn text-label-btn rounded-full hover:bg-primary hover:text-white transition-colors">
                Visit Our Page
              </a>
            </div>
          </AnimatedSection>

          {/* Email Card */}
          <AnimatedSection direction="up" delay={0.3}>
            <div className="bg-surface-container-lowest rounded-xl p-8 shadow-[0_4px_16px_rgba(0,0,0,0.1)] border-t-4 border-secondary flex flex-col items-center text-center group hover:-translate-y-2 transition-transform duration-300 h-full">
              <div className="w-20 h-20 bg-secondary/10 rounded-full flex items-center justify-center mb-6">
                <span className="material-symbols-outlined text-4xl text-secondary" style={{ fontVariationSettings: "'FILL' 0" }}>mail</span>
              </div>
              <h2 className="font-subheading text-subheading text-on-surface mb-4">Direct Arrangements</h2>
              <p className="font-body-md text-body-md text-on-surface-variant mb-8 flex-grow">
                Want to sponsor a specific project, donate stock, or make a larger contribution? Reach out directly.
              </p>
              <a href="mailto:wecycle.community@gmail.com" className="block w-full py-3 border-2 border-secondary text-secondary font-label-btn text-label-btn rounded-full hover:bg-secondary hover:text-white transition-colors">
                Email Us
              </a>
            </div>
          </AnimatedSection>
        </div>

        {/* Shop Upgrades Banner */}
        <AnimatedSection direction="up" delay={0.4}>
          <div className="mt-24 bg-surface-container rounded-xl p-8 md:p-12 border border-outline-variant relative overflow-hidden">
            <div className="absolute -right-24 -bottom-24 opacity-10">
              <span className="material-symbols-outlined text-[300px] text-primary" style={{ fontVariationSettings: "'FILL' 0" }}>build</span>
            </div>
            <div className="relative z-10 max-w-2xl">
              <span className="inline-block px-3 py-1 bg-[#E0F2FE] text-[#006C9C] font-label-btn text-label-btn rounded-full mb-4 text-sm">Current Goal</span>
              <h3 className="font-headline-lg text-headline-lg-mobile md:text-headline-lg text-on-surface mb-4">Workshop Upgrades</h3>
              <p className="font-body-lg text-body-lg text-on-surface-variant">
                We're currently raising funds to purchase three professional-grade Park Tool repair stands and update our wheel truing equipment. These upgrades will allow us to host more volunteers simultaneously and speed up our refurbishment process.
              </p>
            </div>
          </div>
        </AnimatedSection>
      </div>
    </div>
  );
}
