import AnimatedSection from "@/components/AnimatedSection";
import ContactForm from "./ContactForm";

export const metadata = {
  title: "We-Cycle | Contact Us",
};

export default function Contact() {
  return (
    <div className="relative w-full overflow-hidden pb-margin-desktop">
      {/* Background Motif */}
      <div className="absolute inset-0 recycle-bg pointer-events-none z-[-1] opacity-50"></div>
      
      <div className="pt-12 pb-24 px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto">
        <AnimatedSection direction="up" className="text-center mb-16">
          <h1 className="font-headline-lg-mobile md:font-headline-lg text-headline-lg-mobile md:text-headline-lg text-primary mb-4 sticker-text uppercase">Get In Touch</h1>
          <p className="font-body-lg text-body-lg text-on-surface-variant max-w-2xl mx-auto">Whether you're looking to donate a bike, volunteer your time, or just want to chat about our mission, we'd love to hear from you.</p>
        </AnimatedSection>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-24 items-start">
          {/* Left Column: Contact Details */}
          <div className="space-y-12">
            <AnimatedSection direction="left" delay={0.1}>
              <div className="bg-surface-container-lowest rounded-xl shadow-[0_8px_16px_-4px_rgba(0,0,0,0.1)] border-t-4 border-[#0098DA] p-8 relative overflow-hidden">
                <div className="absolute -bottom-10 -right-10 opacity-5 w-48 h-48 rounded-full border-8 border-[#0098DA]"></div>
                <div className="absolute -bottom-16 -right-4 opacity-5 w-48 h-48 rounded-full border-8 border-[#0098DA]"></div>
                <h2 className="font-subheading text-subheading text-primary mb-6">Contact Info</h2>
                
                <div className="space-y-6">
                  <div className="flex items-start gap-4">
                    <span className="material-symbols-outlined text-[#0098DA] mt-1">location_on</span>
                    <div>
                      <h3 className="font-label-btn text-label-btn text-on-surface mb-1">Our Workshop</h3>
                      <p className="font-body-md text-body-md text-on-surface-variant">4625 Reliable St<br/>Ames, IA 50014</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <span className="material-symbols-outlined text-[#0098DA] mt-1">call</span>
                    <div>
                      <h3 className="font-label-btn text-label-btn text-on-surface mb-1">Phone</h3>
                      <a className="inline-block mt-1 font-label-btn text-label-btn border-2 border-[#0098DA] text-[#0098DA] px-4 py-1 rounded-full hover:bg-[#E0F2FE] transition-colors duration-200 w-fit" href="tel:+15159920056">(515) 992-0056</a>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <span className="material-symbols-outlined text-[#0098DA] mt-1">mail</span>
                    <div>
                      <h3 className="font-label-btn text-label-btn text-on-surface mb-1">Email</h3>
                      <a className="inline-block mt-1 font-label-btn text-label-btn border-2 border-[#0098DA] text-[#0098DA] px-4 py-1 rounded-full hover:bg-[#E0F2FE] transition-colors duration-200 w-fit" href="mailto:wecycle.community@gmail.com">wecycle.community@gmail.com</a>
                    </div>
                  </div>
                  <div className="flex items-start gap-4 pt-4 border-t border-surface-variant">
                    <span className="material-symbols-outlined text-[#0098DA] mt-1">group</span>
                    <div>
                      <h3 className="font-label-btn text-label-btn text-on-surface mb-1">Social</h3>
                      <a className="inline-block mt-1 font-label-btn text-label-btn border-2 border-[#0098DA] text-[#0098DA] px-4 py-1 rounded-full hover:bg-[#E0F2FE] transition-colors duration-200 w-fit" href="https://www.facebook.com/wecycle.community/" target="_blank" rel="noopener noreferrer">Follow us on Facebook</a>
                    </div>
                  </div>
                </div>
              </div>
            </AnimatedSection>

            {/* Map Placeholder */}
            <AnimatedSection direction="left" delay={0.2}>
              <div className="bg-surface-container-lowest rounded-xl shadow-[0_8px_16px_-4px_rgba(0,0,0,0.1)] p-2 overflow-hidden h-64 relative border border-surface-variant">
                <img 
                  className="w-full h-full object-cover rounded-lg" 
                  alt="Map to Ames, IA" 
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuBK2_Nhi3QInB_fEZuN40M5vOjHu9pNHson4kl9Mhuso_62zV9k3a779Og_gOLkdCmI2DxGLa79eEFUyNwHLoGrPixL3JmQbhLnRB1umWwXL-Fi_bF6ELqM_aSYieV7qGX0ekZG91tRAnaJtGHbGjjEKaaZIhX4egTD-X-eMn1_TFrJTYwGeK_NeS9HcmjGmZNrBtUhmJR1v7YhcmAjDwbcfSVll2ZsnSgAKPIljooZTUT2KXjaT5uV"
                />
                <div className="absolute top-4 left-4 bg-white/90 backdrop-blur px-3 py-1 rounded-full shadow-sm text-xs font-bold text-primary flex items-center gap-1">
                  <span className="material-symbols-outlined text-sm" style={{ fontVariationSettings: "'FILL' 1" }}>directions_car</span> Get Directions
                </div>
              </div>
            </AnimatedSection>
          </div>
          
          {/* Right Column: Contact Form */}
          <AnimatedSection direction="right" delay={0.3}>
            <div className="bg-surface-container-lowest rounded-xl shadow-[0_8px_16px_-4px_rgba(0,0,0,0.1)] border-t-4 border-[#0098DA] p-8 relative">
              <h2 className="font-subheading text-subheading text-primary mb-2">Send a Message</h2>
              <p className="font-body-md text-body-md text-on-surface-variant mb-8">Fill out the form below and we'll get back to you as soon as possible.</p>
              <ContactForm />
            </div>
          </AnimatedSection>
        </div>
      </div>
    </div>
  );
}
