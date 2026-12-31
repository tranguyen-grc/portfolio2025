import ContactLinks from './ContactLinks';

export default function Footer() {
  return (
    <footer className="py-[5rem] flex flex-col gap-7 text-black">
      {/* Headline */}
      <div>
        <h2 className="serif-heading text-black mb-2">Let's connect!</h2>
        <p className="text-rg-sm-normal text-black">
          Get in touch for opportunities or just to say hi!
        </p>
      </div>

      {/* Icons */}
      <ContactLinks className="gap-5" iconClass="h-7 w-auto" />

      {/* Footer note */}
      <div className="text-rg-sm-normal text-black">
        <p>Designed and developed by Tra Nguyen.</p>
        <p className="mt-1 text-tiny-normal">© Tra Nguyen 2026</p>
      </div>
    </footer>
  );
}
