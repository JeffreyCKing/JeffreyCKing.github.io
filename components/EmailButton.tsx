'use client';

import { RiMailLine } from '@remixicon/react';
import { Button } from './ui/button';

// The address is only assembled on click, so it is not in the page for simple scrapers to read
export default function EmailButton({ user, domain }: { user: string; domain: string }) {
  return (
    <Button
      variant='outline'
      size='sm'
      className='gap-2'
      onClick={() => {
        window.location.href = `mailto:${user}@${domain}`;
      }}
    >
      <RiMailLine size={16} />
      Email
    </Button>
  );
}
