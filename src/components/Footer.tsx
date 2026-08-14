import Link from "next/link";
import Image from "next/image";

export default function Footer() {
  return (
    <footer className="bg-surface-container-highest flat no-shadows">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter px-margin-mobile md:px-margin-desktop py-12 max-w-container-max mx-auto">
        <div>
          <Link href="/" className="inline-block mb-4">
            <Image src="/logo.png" alt="We-Cycle Logo" width={200} height={66} className="object-contain" />
          </Link>
          <p className="font-subheading text-subheading text-on-surface mb-4">
            Rebuilding people through the power of a bicycle
          </p>
          <p className="font-body-md text-body-md text-on-surface opacity-70">
            © {new Date().getFullYear()} We-Cycle. Empowering communities through the power of the bicycle.
          </p>
        </div>
        
        <div className="md:col-span-2 flex flex-col md:flex-row gap-12 justify-end mt-8 md:mt-0">
          <div className="flex flex-col space-y-3">
            <h4 className="font-headline-lg text-headline-lg-mobile md:text-[24px] text-on-surface mb-2">Quick Links</h4>
            <Link href="/" className="text-primary underline focus-within:ring-2 focus-within:ring-primary hover:translate-x-1 transition-transform duration-200">
              Home
            </Link>
            <Link href="/volunteer" className="text-on-surface-variant hover:text-primary focus-within:ring-2 focus-within:ring-primary hover:translate-x-1 transition-transform duration-200">
              Volunteer
            </Link>
            <Link href="/donate-money" className="text-on-surface-variant hover:text-primary focus-within:ring-2 focus-within:ring-primary hover:translate-x-1 transition-transform duration-200">
              Donate
            </Link>
          </div>
          
          <div className="flex flex-col space-y-3">
            <h4 className="font-headline-lg text-headline-lg-mobile md:text-[24px] text-on-surface mb-2">Legal & Admin</h4>
            <Link href="/" className="text-on-surface-variant hover:text-primary focus-within:ring-2 focus-within:ring-primary hover:translate-x-1 transition-transform duration-200">
              Privacy Policy
            </Link>
            <Link href="/" className="text-on-surface-variant hover:text-primary focus-within:ring-2 focus-within:ring-primary hover:translate-x-1 transition-transform duration-200">
              Terms of Service
            </Link>
            <Link href="/admin/login" className="text-on-surface-variant hover:text-primary focus-within:ring-2 focus-within:ring-primary hover:translate-x-1 transition-transform duration-200">
              Admin Portal
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
