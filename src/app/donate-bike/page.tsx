import AnimatedSection from "@/components/AnimatedSection";
import Link from "next/link";

export const metadata = {
  title: "Donate a Bike | We-Cycle",
};

export default function DonateBike() {
  return (
    <div className="relative w-full overflow-hidden pb-margin-desktop">
      {/* Decorative Watermark */}
      <div className="absolute inset-0 pointer-events-none text-primary mix-blend-multiply z-0 opacity-5"
        style={{
          backgroundImage: "url('data:image/svg+xml;utf8,<svg viewBox=\"0 0 100 100\" xmlns=\"http://www.w3.org/2000/svg\"><path d=\"M50 0 A50 50 0 1 1 0 50\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"10\"/></svg>')",
          backgroundRepeat: "repeat",
          backgroundSize: "200px"
        }}
      ></div>
      
      <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop py-12 md:py-24 relative z-10">
        {/* Header Section */}
        <AnimatedSection direction="up" className="mb-16 md:mb-24 text-center md:text-left">
          <h1 className="font-display-lg text-headline-lg-mobile md:text-display-lg text-on-surface inline-block bg-surface-container-lowest px-4 py-2 border-2 border-on-surface transform -rotate-1 shadow-[4px_4px_0_theme('colors.on-surface')]">
            Donate a Bicycle or Parts
          </h1>
          <p className="font-body-lg text-body-lg text-on-surface-variant mt-6 max-w-2xl mx-auto md:mx-0">
            Your unused gear can fuel our community. Help us get more people riding safely and affordably.
          </p>
        </AnimatedSection>
        
        {/* Content Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter">
          {/* Left Column: What we accept */}
          <div className="md:col-span-7 space-y-gutter">
            <AnimatedSection direction="left" delay={0.1}>
              <h2 className="font-subheading text-subheading text-primary border-b-2 border-primary pb-2 inline-block">What We Need</h2>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter mt-6">
                {/* Adult Bikes Card */}
                <div className="bg-surface-container-lowest rounded-xl shadow-[0_16px_32px_-16px_rgba(0,0,0,0.1)] border-t-4 border-primary p-6 relative overflow-hidden group">
                  <span className="material-symbols-outlined absolute top-4 right-4 text-4xl text-surface-container group-hover:text-primary transition-colors" style={{ fontVariationSettings: "'FILL' 0" }}>directions_bike</span>
                  <h3 className="font-subheading text-body-lg font-bold mb-2">Adult Bicycles</h3>
                  <p className="font-body-md text-body-md text-on-surface-variant">
                    We accept adult bikes in both working condition or those needing moderate repair. Hybrids, road bikes, and mountain bikes welcome.
                  </p>
                </div>
                
                {/* Parts Card */}
                <div className="bg-surface-container-lowest rounded-xl shadow-[0_16px_32px_-16px_rgba(0,0,0,0.1)] border-t-4 border-primary p-6 relative overflow-hidden group">
                  <span className="material-symbols-outlined absolute top-4 right-4 text-4xl text-surface-container group-hover:text-primary transition-colors" style={{ fontVariationSettings: "'FILL' 0" }}>settings</span>
                  <h3 className="font-subheading text-body-lg font-bold mb-2">Spare Parts</h3>
                  <p className="font-body-md text-body-md text-on-surface-variant">
                    Wheels, usable tires, derailleurs, shifters, and tools. Clean, usable components help us build reliable rides.
                  </p>
                </div>
              </div>
            </AnimatedSection>
            
            {/* Distinct Warning Card */}
            <AnimatedSection direction="up" delay={0.2}>
              <div className="mt-8 bg-error-container text-on-error-container rounded-xl border-2 border-error p-6 flex items-start gap-4">
                <span className="material-symbols-outlined text-error" style={{ fontVariationSettings: "'FILL' 1" }}>warning</span>
                <div>
                  <h3 className="font-subheading text-body-lg font-bold mb-1 uppercase tracking-wider text-error">Important</h3>
                  <p className="font-body-md text-body-md">
                    <strong>We do NOT accept children's bicycles.</strong> Due to storage limits and high demand for adult transit, we cannot process kids' bikes. Please consider redirecting these to local thrift stores or family shelters.
                  </p>
                </div>
              </div>
            </AnimatedSection>
          </div>
          
          {/* Right Column: How to donate */}
          <AnimatedSection direction="right" delay={0.3} className="md:col-span-4 md:col-start-9">
            <div className="bg-surface-container p-8 rounded-xl border border-outline-variant">
              <h2 className="font-subheading text-subheading text-on-surface mb-8">How to Donate</h2>
              
              <ol className="space-y-6 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-outline-variant before:to-transparent">
                {/* Step 1 */}
                <li className="relative flex items-center gap-4">
                  <div className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary text-on-primary font-bold shadow-sm z-10 border-2 border-surface">1</div>
                  <div className="min-w-0 flex-1">
                    <h3 className="font-subheading text-body-lg font-bold">Call Us</h3>
                    <p className="text-on-surface-variant">Reach out at <strong>515-992-0056</strong> to discuss your donation.</p>
                  </div>
                </li>
                {/* Step 2 */}
                <li className="relative flex items-center gap-4">
                  <div className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-surface-container-highest text-on-surface font-bold shadow-sm z-10 border-2 border-outline-variant">2</div>
                  <div className="min-w-0 flex-1">
                    <h3 className="font-subheading text-body-lg font-bold">Schedule</h3>
                    <p className="text-on-surface-variant">Set up a specific drop-off appointment.</p>
                  </div>
                </li>
                {/* Step 3 */}
                <li className="relative flex items-center gap-4">
                  <div className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-surface-container-highest text-on-surface font-bold shadow-sm z-10 border-2 border-outline-variant">3</div>
                  <div className="min-w-0 flex-1">
                    <h3 className="font-subheading text-body-lg font-bold">Drop Off</h3>
                    <p className="text-on-surface-variant">Bring items to <strong>4625 Reliable St.</strong> during your slot.</p>
                  </div>
                </li>
              </ol>
              
              <div className="mt-10">
                <a 
                  href="tel:515-992-0056"
                  className="block w-full text-center font-label-btn text-label-btn bg-primary text-on-primary py-4 rounded-full border-b-4 border-on-tertiary-fixed-variant hover:translate-y-[2px] hover:border-b-2 active:translate-y-[4px] active:border-b-0 transition-all shadow-[4px_4px_0_theme('colors.on-surface')]"
                >
                  Call to Schedule
                </a>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </div>
    </div>
  );
}
