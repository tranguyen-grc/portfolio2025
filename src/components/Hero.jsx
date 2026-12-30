import linkedin from '../assets/linkedin.svg';
import behance from '../assets/behance.svg';
import email from '../assets/email.svg';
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
    px-6 sm:px-10 lg:px-[12.625rem]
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
          <div className="flex flex-col items-start gap-6 w-full max-w-[25.1875rem] min-w-[12rem] text-left">
            <RevealTitle className="serif-title text-black">Tra Nguyen</RevealTitle>
            <Reveal as="p" className="text-rg-sm-normal text-black">
              A multidisciplinary designer pursuing a Master's in Human - Computer Interaction +
              Design at the University of Washington.
            </Reveal>
            <Reveal className="flex gap-4 items-center">
              <a
                href="https://www.linkedin.com/in/nguyen-tra/"
                target="_blank"
                rel="noopener noreferrer"
              >
                <img src={linkedin} alt="LinkedIn" className="w-5 h-5" />
              </a>
              <a
                href="https://www.behance.net/tranguyen58"
                target="_blank"
                rel="noopener noreferrer"
              >
                <img src={behance} alt="Behance" className="w-5 h-5" />
              </a>
              <a href="mailto:chiptra292@gmail.com">
                <img src={email} alt="Email" className="w-5 h-5" />
              </a>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
