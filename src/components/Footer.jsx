import ContactLinks from './ContactLinks';
import Guestbook from './guestbook/Guestbook';

export default function Footer({ hasGuestbook = true }) {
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

      {hasGuestbook && (
        <div className="my-8">
          <h2 className="serif-heading text-black mb-2">Guestbook</h2>
          <Guestbook />
        </div>
      )}

      {/* Footer note */}
      <div className="text-rg-sm-normal text-black">
        <p>Designed and developed by Tra Nguyen.</p>
        <p className="mt-1 text-tiny-normal">© Tra Nguyen 2026</p>
      </div>
    </footer>
  );
}
