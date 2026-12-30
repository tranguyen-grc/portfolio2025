import ContactLinks from './ContactLinks';
import GuestbookBook from './guestbook/GuestbookBook';

export default function Footer({ hasGuestbook = false }) {
  return (
    <footer className="py-[5rem] flex flex-col gap-12 text-black md:flex-row md:items-center md:justify-between">
      <div className="flex flex-col gap-7">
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
      </div>

      {hasGuestbook && (
        <div className="order-first self-center md:order-none md:mr-[8%]">
          <GuestbookBook />
        </div>
      )}
    </footer>
  );
}
