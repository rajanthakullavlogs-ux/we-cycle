import AnimatedSection from "@/components/AnimatedSection";
import AnimatedCounter from "@/components/AnimatedCounter";
import Link from "next/link";
import Image from "next/image";
import ParallaxImage from "@/components/ParallaxImage";

export default function Home() {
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
              DID YOU KNOW...<br/>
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
              <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>info</span>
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
            <p className="font-body-lg text-body-lg text-on-surface-variant max-w-2xl mx-auto mb-16">Since our founding, we've been dedicated to getting Ames rolling. Here is what our amazing community has achieved together.</p>
          </AnimatedSection>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <AnimatedSection direction="up" delay={0.1}>
              <div className="bg-surface-container-lowest p-8 rounded-2xl shadow-sm border border-surface-variant transform hover:-translate-y-2 transition-transform duration-300">
                <span className="font-display-lg text-display-lg text-[#0098DA] block mb-2"><AnimatedCounter end={500} suffix="+" /></span>
                <h3 className="font-subheading text-subheading text-on-surface mb-2">Bikes Refurbished</h3>
                <p className="font-body-md text-on-surface-variant">Saved from the landfill and given a second life on the road.</p>
              </div>
            </AnimatedSection>
            
            <AnimatedSection direction="up" delay={0.2}>
              <div className="bg-surface-container-lowest p-8 rounded-2xl shadow-sm border border-surface-variant transform hover:-translate-y-2 transition-transform duration-300">
                <span className="font-display-lg text-display-lg text-[#0098DA] block mb-2"><AnimatedCounter end={1200} suffix="+" /></span>
                <h3 className="font-subheading text-subheading text-on-surface mb-2">Volunteer Hours</h3>
                <p className="font-body-md text-on-surface-variant">Donated by passionate community members who want to give back.</p>
              </div>
            </AnimatedSection>

            <AnimatedSection direction="up" delay={0.3}>
              <div className="bg-surface-container-lowest p-8 rounded-2xl shadow-sm border border-surface-variant transform hover:-translate-y-2 transition-transform duration-300">
                <span className="font-display-lg text-display-lg text-[#0098DA] block mb-2"><AnimatedCounter end={14} /></span>
                <h3 className="font-subheading text-subheading text-on-surface mb-2">Community Partners</h3>
                <p className="font-body-md text-on-surface-variant">Working together with local organizations to reach those in need.</p>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="bg-surface-container-lowest py-24 relative overflow-hidden">
        {/* Background watermark */}
        <div className="absolute inset-0 z-0 opacity-[0.03] pointer-events-none"
          style={{
            backgroundImage: "url('data:image/svg+xml;utf8,<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"200\" height=\"200\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"%230098DA\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx=\"12\" cy=\"12\" r=\"10\"></circle><circle cx=\"12\" cy=\"12\" r=\"3\"></circle></svg>')",
            backgroundRepeat: "space",
          }}
        ></div>
        <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop relative z-10">
          <AnimatedSection direction="up" className="text-center mb-16">
            <h2 className="font-headline-lg text-headline-lg-mobile md:text-headline-lg text-primary sticker-text mb-4">HOW IT WORKS</h2>
            <p className="font-body-lg text-body-lg text-on-surface-variant max-w-2xl mx-auto">The journey of a We-Cycle bike from donation to its new home.</p>
          </AnimatedSection>
          
          <div className="flex flex-col md:flex-row items-center justify-between gap-8 md:gap-4">
            <AnimatedSection direction="up" delay={0.1} className="flex-1 text-center w-full">
              <div className="w-24 h-24 bg-[#E0F2FE] rounded-full flex items-center justify-center mx-auto mb-6 shadow-[0_8px_16px_-4px_rgba(0,0,0,0.1)] border-4 border-white">
                <span className="material-symbols-outlined text-4xl text-[#006C9C]">favorite</span>
              </div>
              <h3 className="font-subheading text-subheading text-primary mb-3">1. You Donate</h3>
              <p className="font-body-md text-on-surface-variant">Community members drop off unused or broken bicycles at our workshop.</p>
            </AnimatedSection>
            
            <div className="hidden md:block w-16 h-1 bg-surface-variant rounded-full mt-[-60px]"></div>
            
            <AnimatedSection direction="up" delay={0.2} className="flex-1 text-center w-full">
              <div className="w-24 h-24 bg-[#E0F2FE] rounded-full flex items-center justify-center mx-auto mb-6 shadow-[0_8px_16px_-4px_rgba(0,0,0,0.1)] border-4 border-white">
                <span className="material-symbols-outlined text-4xl text-[#006C9C]">build</span>
              </div>
              <h3 className="font-subheading text-subheading text-primary mb-3">2. We Refurbish</h3>
              <p className="font-body-md text-on-surface-variant">Our volunteers clean, repair, and replace parts to make them safe and reliable.</p>
            </AnimatedSection>

            <div className="hidden md:block w-16 h-1 bg-surface-variant rounded-full mt-[-60px]"></div>
            
            <AnimatedSection direction="up" delay={0.3} className="flex-1 text-center w-full">
              <div className="w-24 h-24 bg-[#E0F2FE] rounded-full flex items-center justify-center mx-auto mb-6 shadow-[0_8px_16px_-4px_rgba(0,0,0,0.1)] border-4 border-white">
                <span className="material-symbols-outlined text-4xl text-[#006C9C]">directions_bike</span>
              </div>
              <h3 className="font-subheading text-subheading text-primary mb-3">3. They Ride</h3>
              <p className="font-body-md text-on-surface-variant">Bikes are distributed to individuals in need of reliable transportation.</p>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Mini Cards Section */}
      <section className="bg-surface-container-low py-24">
        <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop">
          <AnimatedSection direction="up">
            <h2 className="font-headline-lg text-headline-lg-mobile md:text-headline-lg text-primary sticker-text mb-12 text-center">GET INVOLVED</h2>
          </AnimatedSection>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <AnimatedSection direction="up" delay={0.1}>
              <div className="bg-white p-6 rounded-xl shadow-[0_16px_32px_-16px_rgba(0,0,0,0.1)] border-t-4 border-[#0098DA] hover:-translate-y-2 transition-transform duration-300 h-full flex flex-col">
                <div className="w-12 h-12 bg-[#E0F2FE] rounded-full flex items-center justify-center mb-6">
                  <span className="material-symbols-outlined text-[#006C9C]">directions_bike</span>
                </div>
                <h3 className="font-subheading text-subheading text-on-surface mb-3">Need a Bike</h3>
                <p className="font-body-md text-body-md text-on-surface-variant mb-6 flex-grow">If you need reliable transportation for work, school, or errands, our referral program might be for you.</p>
                <Link href="/need-bike" className="inline-flex items-center justify-center font-label-btn text-label-btn border-2 border-[#0098DA] text-[#0098DA] px-6 py-2 rounded-full hover:bg-[#E0F2FE] transition-colors duration-200 group mt-auto self-start w-fit">
                  Learn more 
                  <span className="material-symbols-outlined ml-1 group-hover:translate-x-1 transition-transform">arrow_forward</span>
                </Link>
              </div>
            </AnimatedSection>

            <AnimatedSection direction="up" delay={0.2}>
              <div className="bg-white p-6 rounded-xl shadow-[0_16px_32px_-16px_rgba(0,0,0,0.1)] border-t-4 border-[#0098DA] hover:-translate-y-2 transition-transform duration-300 h-full flex flex-col">
                <div className="w-12 h-12 bg-[#E0F2FE] rounded-full flex items-center justify-center mb-6">
                  <span className="material-symbols-outlined text-[#006C9C]">handyman</span>
                </div>
                <h3 className="font-subheading text-subheading text-on-surface mb-3">Volunteer</h3>
                <p className="font-body-md text-body-md text-on-surface-variant mb-6 flex-grow">No mechanical experience needed! Join our community nights to wrench, clean, or help organize the shop.</p>
                <Link href="/volunteer" className="inline-flex items-center justify-center font-label-btn text-label-btn border-2 border-[#0098DA] text-[#0098DA] px-6 py-2 rounded-full hover:bg-[#E0F2FE] transition-colors duration-200 group mt-auto self-start w-fit">
                  Learn more 
                  <span className="material-symbols-outlined ml-1 group-hover:translate-x-1 transition-transform">arrow_forward</span>
                </Link>
              </div>
            </AnimatedSection>

            <AnimatedSection direction="up" delay={0.3}>
              <div className="bg-white p-6 rounded-xl shadow-[0_16px_32px_-16px_rgba(0,0,0,0.1)] border-t-4 border-[#0098DA] hover:-translate-y-2 transition-transform duration-300 h-full flex flex-col">
                <div className="w-12 h-12 bg-[#E0F2FE] rounded-full flex items-center justify-center mb-6">
                  <span className="material-symbols-outlined text-[#006C9C]">savings</span>
                </div>
                <h3 className="font-subheading text-subheading text-on-surface mb-3">Give Financially</h3>
                <p className="font-body-md text-body-md text-on-surface-variant mb-6 flex-grow">Your monetary donations buy essential new parts like tubes, cables, and brake pads for our rebuilds.</p>
                <Link href="/donate-money" className="inline-flex items-center justify-center font-label-btn text-label-btn border-2 border-[#0098DA] text-[#0098DA] px-6 py-2 rounded-full hover:bg-[#E0F2FE] transition-colors duration-200 group mt-auto self-start w-fit">
                  Learn more 
                  <span className="material-symbols-outlined ml-1 group-hover:translate-x-1 transition-transform">arrow_forward</span>
                </Link>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Testimonial Banner */}
      <section className="bg-[#006C9C] py-24 relative overflow-hidden text-center text-on-primary">
        <div className="absolute inset-0 opacity-10" 
             style={{ backgroundImage: "radial-gradient(circle at center, white 1px, transparent 1px)", backgroundSize: "30px 30px" }}></div>
        <div className="max-w-4xl mx-auto px-margin-mobile md:px-margin-desktop relative z-10">
          <AnimatedSection direction="up">
            <span className="material-symbols-outlined text-5xl mb-6 opacity-80" style={{ fontVariationSettings: "'FILL' 1" }}>format_quote</span>
            <h2 className="font-display-lg text-headline-lg-mobile md:text-headline-lg leading-tight mb-8" style={{ textShadow: "none" }}>
              "Getting a bike from We-Cycle completely changed my daily commute. I no longer have to walk 45 minutes to work, and I feel more connected to my community than ever."
            </h2>
            <div className="font-label-btn text-label-btn tracking-widest uppercase">
              – Sarah T., <span className="opacity-80">Ames Resident</span>
            </div>
          </AnimatedSection>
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
            <AnimatedSection direction="up" delay={0.1}>
              <div className="relative h-64 md:h-80 rounded-2xl overflow-hidden group shadow-sm border border-surface-variant">
                <Image src="/gallery/gallery-1.jpg" alt="We-Cycle Workshop" fill className="object-cover group-hover:scale-105 transition-transform duration-500" />
              </div>
            </AnimatedSection>
            <AnimatedSection direction="up" delay={0.2}>
              <div className="relative h-64 md:h-80 rounded-2xl overflow-hidden group shadow-sm border border-surface-variant">
                <Image src="/gallery/gallery-2.jpg" alt="Happy bike recipient" fill className="object-cover group-hover:scale-105 transition-transform duration-500" />
              </div>
            </AnimatedSection>
            <AnimatedSection direction="up" delay={0.3}>
              <div className="relative h-64 md:h-80 rounded-2xl overflow-hidden group shadow-sm border border-surface-variant">
                <Image src="/gallery/gallery-3.jpg" alt="Community member with new bike" fill className="object-cover group-hover:scale-105 transition-transform duration-500" />
              </div>
            </AnimatedSection>
          </div>
          
          <AnimatedSection direction="up" delay={0.4} className="text-center">
            <Link href="/gallery" className="inline-flex items-center justify-center font-label-btn text-label-btn border-2 border-primary text-primary px-8 py-3 rounded-full hover:bg-surface-container-low transition-colors duration-200 group">
              View Full Gallery <span className="material-symbols-outlined ml-2 group-hover:translate-x-1 transition-transform">arrow_forward</span>
            </Link>
          </AnimatedSection>
        </div>
      </section>

      {/* Partner Logo Strip */}
      <section className="bg-surface py-12 border-y border-surface-variant">
        <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop text-center">
          <p className="font-label-btn text-label-btn text-outline mb-6 uppercase tracking-wider">Working alongside community partners</p>
          <div className="flex flex-wrap justify-center items-center gap-8 md:gap-16 opacity-60 grayscale hover:grayscale-0 transition-all duration-300">
            <span className="font-display-lg text-headline-lg-mobile text-on-surface-variant">UNITED WAY</span>
            <span className="font-display-lg text-headline-lg-mobile text-on-surface-variant">CITY OF AMES</span>
            <span className="font-display-lg text-headline-lg-mobile text-on-surface-variant">ISU CYCLING</span>
            <span className="font-display-lg text-headline-lg-mobile text-on-surface-variant">FOOD BANK</span>
          </div>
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
            <AnimatedSection direction="up" delay={0.1}>
              <div className="bg-white rounded-xl shadow-[0_16px_32px_-16px_rgba(0,0,0,0.1)] border-t-4 border-[#0098DA] overflow-hidden flex flex-col md:flex-row group h-full">
                <div className="md:w-2/5 h-48 md:h-auto overflow-hidden">
                  <div 
                    className="bg-cover bg-center w-full h-full group-hover:scale-105 transition-transform duration-500" 
                    style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuCD5JMnfGKqi3uDzBFc6Fjrk-p5mPW-MZO_9tGKXCJftgKcoymLbqJPe6cFSoAr6c7laPnex51ney5f1Iv_Kivt6OcmVjO-SWPkJsiA8SZbtvGLJAhY3MQHG3dEizt3Hqu884_jfEA1PhwxSjL61fgeDcrqsj9NMEJGruOB-t5MCXVakT4NdqY6ECsEwNawUsuMEy-FSTbVI1OHj0iRtV6fYFFKzptyv2S59kGsokuMAKclIj7dOWgs')" }}
                  />
                </div>
                <div className="p-6 md:w-3/5 flex flex-col justify-center">
                  <span className="inline-block bg-[#E0F2FE] text-[#006C9C] font-label-btn text-caption px-2 py-1 rounded-full mb-3 self-start">Workshop Update</span>
                  <h3 className="font-subheading text-body-lg font-bold text-on-surface mb-2 line-clamp-2">Spring Cleaning: 50 Bikes Ready for New Homes</h3>
                  <p className="font-body-md text-caption text-on-surface-variant mb-4 line-clamp-2">Thanks to our amazing volunteers during last week's push, we've cleared the backlog and are ready for distribution.</p>
                  <span className="font-caption text-caption text-outline mt-auto">May 12, 2024</span>
                </div>
              </div>
            </AnimatedSection>

            <AnimatedSection direction="up" delay={0.2}>
              <div className="bg-white rounded-xl shadow-[0_16px_32px_-16px_rgba(0,0,0,0.1)] border-t-4 border-[#0098DA] overflow-hidden flex flex-col md:flex-row group h-full">
                <div className="md:w-2/5 h-48 md:h-auto overflow-hidden">
                  <div 
                    className="bg-cover bg-center w-full h-full group-hover:scale-105 transition-transform duration-500" 
                    style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuAluRLOwmxSdgk4VUVd2ZpONNStp1-H6uFu4NYX9LPTDpkTQcIizLmEtdzYoT-ysNhGEmtFtLsVDZhAwXFKxSpkHJC9k86iPNLBk_K4RrWZJfhwRtBP_FhMxR3RlP5VOKwp9u5zo9Ke930zn_xzcMrB28af6xTDew27t9Qm_si3R3aueSt_IiQ3TKBIMlbWp6gyb3EBL8B8L9Kc9KC43LA7jy51dSvk8J4Iluc9OFKUa1yq09td39Mk')" }}
                  />
                </div>
                <div className="p-6 md:w-3/5 flex flex-col justify-center">
                  <span className="inline-block bg-[#E0F2FE] text-[#006C9C] font-label-btn text-caption px-2 py-1 rounded-full mb-3 self-start">Event</span>
                  <h3 className="font-subheading text-body-lg font-bold text-on-surface mb-2 line-clamp-2">Join us for the Annual 'Pedal for a Purpose' Ride</h3>
                  <p className="font-body-md text-caption text-on-surface-variant mb-4 line-clamp-2">Our biggest fundraiser of the year is approaching. Sign up to ride or volunteer at one of our rest stops!</p>
                  <span className="font-caption text-caption text-outline mt-auto">April 28, 2024</span>
                </div>
              </div>
            </AnimatedSection>
          </div>
          
          <Link href="/news" className="md:hidden mt-8 w-full text-center inline-block font-label-btn text-label-btn text-primary border-2 border-primary rounded-full py-3 hover:bg-surface-container-low">
            View all updates
          </Link>
        </div>
      </section>
    </>
  );
}
