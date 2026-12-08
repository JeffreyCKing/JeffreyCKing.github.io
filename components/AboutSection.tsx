import Link from 'next/link';
import Image from 'next/image';
import AboutMd from '@/data/home/About.mdx';
import { personalInfo } from '@/data/website.config';
import { Button } from './ui/button';
import EmailButton from './EmailButton';

export default function AboutSection() {
  return (
    <section className='flex flex-col gap-8'>
      <div className='flex flex-col gap-8 md:flex-row md:justify-between'>
        {personalInfo.profilePicture && (
          <Image
            src={personalInfo.profilePicture}
            alt='profile image'
            width={120}
            height={120}
            className='md:hidden sm:block object-cover aspect-square shrink-0 self-start size-[150px]'
          />
        )}
        <div className='flex flex-col gap-3'>
          <h1 className='text-4xl font-semibold'>{personalInfo.name}</h1>
          <h2 className='text-xl font-medium'>
            {personalInfo.role}{' '}
            <a
              href={personalInfo.universityWebsite}
              className='hover:underline'
            >
              @{personalInfo.university}
            </a>
          </h2>
          <div className='flex flex-wrap gap-3'>
            {personalInfo.emails && <EmailButton emails={personalInfo.emails} />}
            {personalInfo.socialMedia.map((social) => (
              <Button asChild variant='outline' key={social.name} size={'sm'}>
                <Link href={social.url} target='_blank' className='gap-2'>
                  {social.icon && (
                    // The mask makes the icon follow the text colour in both themes
                    <span
                      aria-hidden
                      className='inline-block size-4 bg-current'
                      style={{ mask: `url(${social.icon}) center / contain no-repeat` }}
                    />
                  )}
                  {social.name}
                </Link>
              </Button>
            ))}
          </div>
        </div>
        {personalInfo.profilePicture && (
          <Image
            src={personalInfo.profilePicture}
            alt='profile image'
            width={120}
            height={120}
            className='hidden md:block object-cover aspect-square shrink-0 self-start size-[150px]'
          />
        )}
      </div>
      <article className='flex flex-col gap-2 text-pretty'>
        <AboutMd />
      </article>
    </section>
  );
}
