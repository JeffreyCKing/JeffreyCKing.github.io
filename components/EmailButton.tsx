'use client';

import { useEffect, useRef, useState } from 'react';
import { RiMailLine, RiArrowDownSLine } from '@remixicon/react';
import { Button } from './ui/button';

// Addresses are only assembled once the menu is opened, so they are not in the page for simple scrapers to read
export default function EmailButton({ emails }: { emails: { user: string; domain: string }[] }) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  // Close on an outside click or Escape
  useEffect(() => {
    if (!open) return;
    const onPointer = (e: PointerEvent) => {
      if (!ref.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('pointerdown', onPointer);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('pointerdown', onPointer);
      document.removeEventListener('keydown', onKey);
    };
  }, [open]);

  return (
    <div ref={ref} className='relative'>
      <Button variant='outline' size='sm' className='gap-2' aria-expanded={open} onClick={() => setOpen(!open)}>
        <RiMailLine size={16} />
        Email
        <RiArrowDownSLine size={16} />
      </Button>
      {open && (
        <ul className='absolute left-0 top-full z-10 mt-1 rounded-md border bg-white py-1 shadow-md'>
          {emails.map(({ user, domain }) => (
            <li key={`${user}.${domain}`}>
              <a
                href={`mailto:${user}@${domain}`}
                className='block whitespace-nowrap px-3 py-1.5 text-sm hover:bg-neutral-100'
                onClick={() => setOpen(false)}
              >
                {user}@{domain}
              </a>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
