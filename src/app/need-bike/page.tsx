import AnimatedSection from "@/components/AnimatedSection";
import Link from "next/link";

export const metadata = {
  title: "Need a Bike | We-Cycle",
};

export default function NeedBike() {
  return (
    <div className="flex-grow relative px-margin-mobile md:px-margin-desktop py-12 md:py-24 max-w-container-max mx-auto w-full">
      {/* Decorative Watermark */}
      <div className="absolute inset-0 pointer-events-none z-0 opacity-10"
        style={{
          backgroundImage: "url('data:image/svg+xml;utf8,<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"100\" height=\"100\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"%23c9e6ff\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M21 2v6h-6\"/><path d=\"M21 13a9 9 0 1 1-3-7.7L21 8\"/></svg>')",
          backgroundSize: "200px",
          backgroundRepeat: "no-repeat",
          backgroundPosition: "bottom right"
        }}
      ></div>
      
      <div className="relative z-10">
        {/* Header Section */}
        <AnimatedSection direction="up" className="text-center mb-16">
          <h1 className="font-display-lg text-display-lg text-on-surface shadow-[4px_4px_0_#006492] mb-4 uppercase inline-block bg-surface-container-lowest px-4 py-2 border-2 border-on-surface transform rotate-1">Looking for a Bike?</h1>
          <p className="font-body-lg text-body-lg text-on-surface-variant max-w-2xl mx-auto mt-6">
            Whether you need a reliable ride for commuting or looking to support local shops, we have resources to help get you rolling.
          </p>
        </AnimatedSection>
        
        {/* Two-Path Panel Component */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter md:gap-12 items-stretch">
          {/* Panel A: Social Service */}
          <AnimatedSection direction="left" delay={0.1}>
            <div className="bg-surface-container-lowest rounded-xl shadow-[0_4px_16px_rgba(0,0,0,0.1)] border-t-4 border-[#0098DA] p-8 flex flex-col hover:-translate-y-1 transition-transform duration-300 relative overflow-hidden group h-full">
              <div className="absolute -right-8 -top-8 bg-secondary-fixed rounded-full w-32 h-32 opacity-20 group-hover:scale-110 transition-transform duration-500"></div>
              <div className="flex items-center gap-4 mb-6 relative z-10">
                <div className="bg-primary-container text-on-primary w-12 h-12 rounded-full flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>handshake</span>
                </div>
                <h2 className="font-subheading text-subheading text-on-surface leading-tight">Connected to a social service agency?</h2>
              </div>
              <div className="flex-grow relative z-10">
                <p className="font-body-md text-body-md text-on-surface-variant mb-6">
                  If you are currently working with a local social service agency, you may be eligible for a bicycle referral. We partner with 14 agencies across the community to provide reliable transportation.
                </p>
                <div className="bg-surface-container-low rounded-lg p-6 border border-outline-variant">
                  <h3 className="font-label-btn text-label-btn text-primary mb-3 uppercase tracking-wider">The Process</h3>
                  <ol className="list-decimal list-inside font-body-md text-body-md text-on-surface space-y-3">
                    <li>Speak with your agency caseworker.</li>
                    <li>They will submit a referral request on your behalf.</li>
                    <li>We will contact you when a bike is ready.</li>
                  </ol>
                </div>
              </div>
              <div className="mt-8 relative z-10">
                <Link href="/partners" className="w-full font-label-btn text-label-btn bg-surface-container-lowest text-primary border-2 border-[#0098DA] px-6 py-3 rounded-full hover:bg-[#0098DA] hover:text-on-primary transition-colors flex justify-center items-center gap-2">
                  View Partner Agencies
                  <span className="material-symbols-outlined text-sm">arrow_forward</span>
                </Link>
              </div>
            </div>
          </AnimatedSection>
          
          {/* Panel B: Purchase */}
          <AnimatedSection direction="right" delay={0.2}>
            <div className="bg-surface-container-lowest rounded-xl shadow-[0_4px_16px_rgba(0,0,0,0.1)] border-t-4 border-[#0098DA] p-8 flex flex-col hover:-translate-y-1 transition-transform duration-300 relative overflow-hidden group h-full">
              <div className="absolute -right-8 -top-8 bg-tertiary-fixed rounded-full w-32 h-32 opacity-20 group-hover:scale-110 transition-transform duration-500"></div>
              <div className="flex items-center gap-4 mb-6 relative z-10">
                <div className="bg-secondary text-on-secondary w-12 h-12 rounded-full flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>storefront</span>
                </div>
                <h2 className="font-subheading text-subheading text-on-surface leading-tight">Looking to purchase a bike?</h2>
              </div>
              <div className="flex-grow relative z-10 flex flex-col">
                <p className="font-body-md text-body-md text-on-surface-variant mb-6">
                  We encourage supporting the local cycling ecosystem. Ames has excellent local bike shops ready to help you find the perfect ride, accessories, and professional maintenance.
                </p>
                <div className="bg-surface-container-low rounded-lg p-6 border border-outline-variant flex-grow flex flex-col justify-center">
                  <h3 className="font-label-btn text-label-btn text-secondary mb-3 uppercase tracking-wider">Local Ames Shops</h3>
                  <ul className="space-y-4">
                    <li className="flex items-start gap-3">
                      <span className="material-symbols-outlined text-secondary text-xl mt-0.5" style={{ fontVariationSettings: "'FILL' 1" }}>storefront</span>
                      <div>
                        <span className="block font-bold text-on-surface">Skunk River Cycles</span>
                        <span className="block font-caption text-caption text-on-surface-variant">Historic Main Street, Downtown Ames</span>
                      </div>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="material-symbols-outlined text-secondary text-xl mt-0.5" style={{ fontVariationSettings: "'FILL' 1" }}>storefront</span>
                      <div>
                        <span className="block font-bold text-on-surface">Bike World Ames</span>
                        <span className="block font-caption text-caption text-on-surface-variant">126 S 3rd St, Ames, IA</span>
                      </div>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="material-symbols-outlined text-secondary text-xl mt-0.5" style={{ fontVariationSettings: "'FILL' 1" }}>storefront</span>
                      <div>
                        <span className="block font-bold text-on-surface">Bicycle Surplus</span>
                        <span className="block font-caption text-caption text-on-surface-variant">Ames, IA Region</span>
                      </div>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </AnimatedSection>
        </div>
        
        {/* Closing Note */}
        <AnimatedSection direction="up" delay={0.3}>
          <div className="mt-16 text-center max-w-3xl mx-auto">
            <div className="inline-block bg-surface-container rounded-full px-4 py-1 mb-4">
              <span className="font-caption text-caption text-on-surface-variant flex items-center gap-2">
                <span className="material-symbols-outlined text-sm">info</span>
                Important Notice
              </span>
            </div>
            <p className="font-caption text-caption text-outline">
              Please note: We-Cycle operates primarily on donated bicycles. Our inventory is limited and constantly changing. Bikes provided through social service referrals are prioritized based on immediate transportation needs for work or essential services.
            </p>
          </div>
        </AnimatedSection>
      </div>
    </div>
  );
}
