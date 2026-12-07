import AboutSection from '@/components/AboutSection';
import LatestNewsSection from '@/components/LatestNewsSection';
import SelectedPublicationsSection from '@/components/SelectedPublicationsSection';
import bibtex from '@/data/publications/Publications.bib';
import { homepageSection } from '@/data/website.config';

export default function Page() {
  return (
    <main className='md:w-[40rem] m-auto px-8 mt-32 flex flex-col gap-10 mb-20'>
      {homepageSection.AboutSection && <AboutSection />}
      {homepageSection.NewsSection && <LatestNewsSection />}
      {homepageSection.SelectedPublicationsSection && (
        <SelectedPublicationsSection bibtex={bibtex} />
      )}
      <address className='not-italic text-center text-sm text-neutral-600 border-t border-neutral-200 pt-6'>
        Department of Philosophy
        <br />
        106 Somerset St.
        <br />
        5th Floor
        <br />
        New Brunswick, NJ 08901
        <br />
        Room 515
        <br />
        P: <a href='tel:+18489327903' className='hover:underline'>(848) 932-7903</a>
      </address>
    </main>
  );
}
