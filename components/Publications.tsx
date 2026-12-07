import bibtexParse from 'bibtex-parse-js';
import Image from 'next/image';
import { personalInfo } from '@/data/website.config';
import { CustomMDX } from '@/components/mdx';

function authorProcess(authorsStr: string, personalInfoName: string): string {
  const authors = authorsStr.split(/\s+and\s+/);

  const boldedAuthors = authors.map((author) => {
    author = author.trim().split(', ').reverse().join(' ').trim();

    if (author === personalInfoName) {
      return `**${personalInfoName}**`;
    }

    return author;
  });

  return boldedAuthors.join(', ');
}

interface BibtexEntry {
  entryKey: string;
  entryTags: {
    author?: string;
    title?: string;
    url?: string;
    journal?: string;
    booktitle?: string;
    publisher?: string;
    year?: string;
    award?: string;
    keywords?: string;
  };
}

interface ParsedBibtex {
  entryKey: string;
  citationKey: string;
  entryType: string;
  entryTags: BibtexEntry['entryTags'];
}

interface PublicationsProps {
  bibtex: string;
  limit?: number;
  grouped?: boolean;
}

const groups = ['Books', 'Articles', 'Chapters', 'Reference entries'];

function groupOf(item: ParsedBibtex): string {
  if (item.entryTags.keywords?.includes('reference')) return 'Reference entries';
  const type = item.entryType.toLowerCase();
  if (type === 'book') return 'Books';
  return type === 'article' ? 'Articles' : 'Chapters';
}

function PublicationList({ items }: { items: ParsedBibtex[] }) {
  return (
    <ol className='flex flex-col gap-4'>
      {items.map((item) => {
        const processedAuthors = authorProcess(
          item.entryTags.author || '',
          personalInfo.name
        );
        return (
          <li key={item.citationKey} className=' list-decimal'>
            <h2 className='text-base font-medium dark:text-neutral-50'>
              {item.entryTags.url ? (
                <a href={item.entryTags.url} className='underline'>
                  {item.entryTags.title?.replace(/{|}/g, '')}
                </a>
              ) : (
                item.entryTags.title?.replace(/{|}/g, '')
              )}
            </h2>

            <div className=' font-light text-neutral-600 dark:text-neutral-300'>
              {<CustomMDX source={processedAuthors} />}

              <span className=' mr-2 italic font-normal'>
                {item.entryTags.journal?.replace(/{|}/g, '') ||
                  item.entryTags.booktitle?.replace(/{|}/g, '') ||
                  (groupOf(item) === 'Books' && item.entryTags.publisher)}
              </span>
              <span className='mr-2'>{item.entryTags.year}</span>
              {item.entryTags.award &&
                (item.entryTags.award === 'Honorable Mention' ? (
                  <Image
                    src='/honor.jpg'
                    alt='Honorable Mention'
                    width={20}
                    height={20}
                    className=' h-5 w-5 inline-block mr-2'
                  />
                ) : (
                  <Image
                    src='/best.jpg'
                    alt='Honorable Mention'
                    width={20}
                    height={20}
                    className='h-5 w-5 inline-block mr-2'
                  />
                ))}
              <span className='font-bold h-5'>{item.entryTags.award}</span>
            </div>
          </li>
        );
      })}
    </ol>
  );
}

export default function Publications({ bibtex, limit, grouped }: PublicationsProps) {
  // Newest first; entries without a year go last
  const sorted = (bibtex ? (bibtexParse.toJSON(bibtex) as ParsedBibtex[]) : [])
    .sort((a, b) => Number(b.entryTags.year || 0) - Number(a.entryTags.year || 0))
    .slice(0, limit);

  if (!grouped) return <PublicationList items={sorted} />;

  return (
    <div className='flex flex-col gap-10'>
      {groups.map((group) => {
        const items = sorted.filter((item) => groupOf(item) === group);
        return items.length ? (
          <section key={group} className='flex flex-col gap-4'>
            <h2 className='text-2xl font-semibold'>{group}</h2>
            <PublicationList items={items} />
          </section>
        ) : null;
      })}
    </div>
  );
}
