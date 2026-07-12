import AnimatedSection from "@/components/AnimatedSection";
import Link from "next/link";

export const metadata = {
  title: "Volunteer With Us | We-Cycle",
};

export default function Volunteer() {
  return (
    <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop py-12 md:py-24 space-y-16 md:space-y-32 relative">
      {/* Hero Section */}
      <section className="text-center relative max-w-3xl mx-auto">
        <AnimatedSection direction="up">
          <span className="inline-block px-4 py-1 bg-[#E0F2FE] text-[#006C9C] font-label-btn text-label-btn rounded-full mb-6">Join the Movement</span>
          <h1 className="font-display-lg text-display-lg md:text-[96px] md:leading-[100px] text-on-surface shadow-[4px_4px_0_rgba(0,0,0,0.1)] mb-6 transform -rotate-2">
            Volunteer<br/><span className="text-primary">With Us</span>
          </h1>
          <p className="font-body-lg text-body-lg text-on-surface-variant max-w-2xl mx-auto mb-10">
            Roll up your sleeves and help us build a more connected community, one bicycle at a time. Whether you're a seasoned mechanic or a master organizer, there's a place for you in our shop.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a 
              href="mailto:volunteer@we-cycle.org"
              className="font-label-btn text-label-btn bg-primary text-on-primary rounded-full px-8 py-4 border-b-4 border-[#006C9C] hover:bg-primary-container hover:-translate-y-1 active:translate-y-1 active:border-b-0 transition-all duration-200 inline-flex items-center justify-center gap-2 group"
            >
              <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>mail</span>
              Get in Touch
            </a>
          </div>
        </AnimatedSection>
        
        {/* Abstract background shape */}
        <div className="absolute -top-20 -left-20 w-64 h-64 bg-secondary-fixed rounded-full mix-blend-multiply filter blur-3xl opacity-50 -z-10"></div>
        <div className="absolute top-40 -right-20 w-72 h-72 bg-primary-fixed rounded-full mix-blend-multiply filter blur-3xl opacity-50 -z-10"></div>
      </section>

      {/* Image Banner */}
      <AnimatedSection direction="up" delay={0.2}>
        <section className="w-full h-64 md:h-[400px] rounded-xl overflow-hidden relative border-4 border-primary shadow-xl rotate-1 hover:rotate-0 transition-transform duration-500">
          <img 
            alt="Community bicycle workshop space" 
            className="w-full h-full object-cover" 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuDDLiX6rh_Ok9b87Q4hdgj1ngrYIYxlVhTT__tbw2dsxWOgQbbqhwVw2ck67Q4r4c4EOUH-1Z2uAK9ES7sQGz69C4wk3ZfoTfjBaP0A8K8yXxY5nJLLXkWwOs05AG6FhVXuX8V_fWHv0GJPG-uTWH3-Hi9AqNW2ztZ1p13Ruym1gKQMg3h3MEjBEP6VOzlrMCIvRgvhQIVpl2UF03UOZ36Ua2uFAxZMd1_DK99kUdh5qK7BUHtt2RCX"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-8">
            <p className="font-subheading text-subheading text-white shadow-[4px_4px_0_rgba(0,0,0,0.1)]">Building bikes, building community.</p>
          </div>
        </section>
      </AnimatedSection>

      {/* Roles Bento Grid */}
      <section className="space-y-12">
        <AnimatedSection direction="up">
          <div className="text-center md:text-left flex flex-col md:flex-row md:items-end justify-between gap-6 border-b-4 border-surface-variant pb-4">
            <div>
              <h2 className="font-headline-lg text-headline-lg-mobile md:text-headline-lg text-on-surface">Available Roles</h2>
              <p className="font-body-md text-body-md text-on-surface-variant mt-2">Find where you fit in our ecosystem.</p>
            </div>
            <span className="material-symbols-outlined text-4xl text-outline-variant hidden md:block">build_circle</span>
          </div>
        </AnimatedSection>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter">
          {/* Role Card 1 */}
          <AnimatedSection direction="left" delay={0.1}>
            <div className="bg-surface-container-lowest rounded-xl p-8 shadow-[0_4px_16px_-4px_rgba(0,0,0,0.1)] border-t-4 border-primary relative overflow-hidden group hover:-translate-y-2 transition-transform duration-300 h-full flex flex-col">
              <div className="absolute top-0 right-0 p-6 opacity-10 group-hover:opacity-20 transition-opacity duration-300 transform group-hover:rotate-12">
                <span className="material-symbols-outlined text-8xl">handyman</span>
              </div>
              <div>
                <span className="inline-block px-3 py-1 bg-surface-container text-on-surface-variant font-label-btn text-caption rounded-full mb-6">Hands-On</span>
                <h3 className="font-subheading text-subheading text-on-surface mb-4 flex items-center gap-2">
                  <span className="material-symbols-outlined text-primary" style={{ fontVariationSettings: "'FILL' 1" }}>build</span>
                  Bike Mechanic
                </h3>
                <p className="font-body-md text-body-md text-on-surface-variant mb-8 relative z-10">
                  Help us refurbish donated bicycles to get them back on the road safely. We need people who know their way around a bottom bracket, but we also welcome eager learners willing to get their hands greasy.
                </p>
                <ul className="space-y-3 mb-8 font-body-md text-body-md text-on-surface relative z-10 flex-grow">
                  <li className="flex items-start gap-3">
                    <span className="material-symbols-outlined text-secondary text-sm mt-1">check_circle</span>
                    Diagnose and repair bikes
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="material-symbols-outlined text-secondary text-sm mt-1">check_circle</span>
                    Tear down unrepairable frames for parts
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="material-symbols-outlined text-secondary text-sm mt-1">check_circle</span>
                    Help keep the workshop organized
                  </li>
                </ul>
              </div>
              <Link 
                href="/contact?subject=Volunteering"
                className="font-label-btn text-label-btn bg-primary text-white text-center px-6 py-3 rounded-full hover:bg-primary-container hover:-translate-y-1 active:translate-y-0 transition-all mt-auto flex justify-center items-center gap-2 border-b-4 border-primary-container active:border-b-2"
              >
                I'm interested <span className="material-symbols-outlined text-sm">arrow_forward</span>
              </Link>
            </div>
          </AnimatedSection>
          
          {/* Role Card 2 */}
          <AnimatedSection direction="right" delay={0.2}>
            <div className="bg-surface-container-lowest rounded-xl p-8 shadow-[0_4px_16px_-4px_rgba(0,0,0,0.1)] border-t-4 border-secondary relative overflow-hidden group hover:-translate-y-2 transition-transform duration-300 h-full flex flex-col">
              <div className="absolute top-0 right-0 p-6 opacity-10 group-hover:opacity-20 transition-opacity duration-300 transform group-hover:-rotate-12">
                <span className="material-symbols-outlined text-8xl">event_note</span>
              </div>
              <div>
                <span className="inline-block px-3 py-1 bg-surface-container text-on-surface-variant font-label-btn text-caption rounded-full mb-6">Behind the Scenes</span>
                <h3 className="font-subheading text-subheading text-on-surface mb-4 flex items-center gap-2">
                  <span className="material-symbols-outlined text-secondary" style={{ fontVariationSettings: "'FILL' 1" }}>group</span>
                  Coordination & Logistics
                </h3>
                <p className="font-body-md text-body-md text-on-surface-variant mb-8 relative z-10">
                  Not a wrench wizard? No problem! We need organized, passionate individuals to help run events, manage bike intakes, and keep our community programs running smoothly.
                </p>
                <ul className="space-y-3 mb-8 font-body-md text-body-md text-on-surface relative z-10 flex-grow">
                  <li className="flex items-start gap-3">
                    <span className="material-symbols-outlined text-secondary text-sm mt-1">check_circle</span>
                    Manage intake for donated bikes
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="material-symbols-outlined text-secondary text-sm mt-1">check_circle</span>
                    Help coordinate community ride events
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="material-symbols-outlined text-secondary text-sm mt-1">check_circle</span>
                    Assist with social media and outreach
                  </li>
                </ul>
              </div>
              <Link 
                href="/contact?subject=Volunteering"
                className="font-label-btn text-label-btn bg-secondary text-white text-center px-6 py-3 rounded-full hover:bg-secondary-container hover:-translate-y-1 active:translate-y-0 transition-all mt-auto flex justify-center items-center gap-2 border-b-4 border-secondary-container active:border-b-2"
              >
                I'm interested <span className="material-symbols-outlined text-sm">arrow_forward</span>
              </Link>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Thank You Note */}
      <AnimatedSection direction="up" delay={0.3}>
        <section className="bg-surface-container rounded-xl p-8 md:p-12 text-center relative overflow-hidden border-2 border-dashed border-outline-variant">
          <div className="max-w-2xl mx-auto relative z-10">
            <span className="material-symbols-outlined text-5xl text-primary mb-4 block" style={{ fontVariationSettings: "'FILL' 1" }}>favorite</span>
            <h3 className="font-headline-lg text-headline-lg-mobile text-on-surface mb-4">To Our Current Crew</h3>
            <p className="font-subheading text-subheading text-on-surface-variant">
              We couldn't do it without you!
            </p>
            <p className="font-body-md text-body-md text-on-surface-variant mt-4">
              Every hour logged, every tire patched, and every smile shared helps keep the wheels turning. Thank you for your continued dedication to the shop.
            </p>
          </div>
        </section>
      </AnimatedSection>
    </div>
  );
}
