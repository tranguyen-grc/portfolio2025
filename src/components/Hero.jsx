import ContactLinks from './ContactLinks';
import Reveal from './motion/Reveal';
import RevealTitle from './motion/RevealTitle';
import PortraitWithBlobs from './PortraitWithBlobs';

export default function Hero() {
  return (
    <section
      className="
    flex flex-col items-start gap-[10rem]
    w-full max-w-[90rem]
    min-h-screen md:h-auto
    px-6 sm:px-10 lg:px-0
    pt-[6rem] sm:pt-[8rem] md:pt-[8rem] lg:pt-[8rem] xl:pt-[8rem]
    pb-[6rem] sm:pb-[8rem] lg:pb-[10rem]
    mx-auto
  "
    >
      <div
        className="
    flex justify-center w-full
    min-h-[80vh] sm:min-h-fit
    items-center sm:items-start
  "
      >
        <div
          className="
      flex flex-col md:flex-row
      items-center md:items-center
      gap-10 md:gap-[5.1875rem]
      w-fit
    "
        >
          {/* Left: Image block */}
          <Reveal className="flex-shrink-0 w-[15rem] sm:w-[20rem] md:w-[26rem] lg:w-[29rem]">
            <PortraitWithBlobs />
          </Reveal>

          {/* Right: Text block */}
          <div className="relative z-10 flex flex-col items-start gap-6 w-full max-w-[25.1875rem] min-w-[12rem] text-left">
            <RevealTitle className="serif-title text-black">Tra Nguyen</RevealTitle>
            <Reveal as="p" className="text-rg-sm-normal text-black">
              {/* Keeps the dash and plus off the ends of lines */}A multidisciplinary designer
              pursuing a Master's in <span className="whitespace-nowrap">Human - Computer</span>{' '}
              <span className="whitespace-nowrap">Interaction + Design</span> at the University of
              Washington.
            </Reveal>
            <Reveal>
              <ContactLinks className="gap-4" iconClass="h-5 w-auto" />
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
