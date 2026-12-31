import BackLink from '../components/BackLink';
import Reveal from '../components/motion/Reveal';
import RevealPage from '../components/motion/RevealPage';
import RevealTitle from '../components/motion/RevealTitle';

export default function NotFound() {
  return (
    <RevealPage>
      <div className="p-8 text-center">
        <RevealTitle className="serif-title mb-3 text-black">404 - Page Not Found</RevealTitle>
        <Reveal as="p" className="text-rg-sm-normal text-black">
          The page you're looking for doesn't exist.
        </Reveal>
        <Reveal className="mt-6">
          <BackLink to="/" page="Work" />
        </Reveal>
      </div>
    </RevealPage>
  );
}
