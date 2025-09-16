import * as React from 'react';
import Image from 'next/image';
import { cn } from '@/lib/utils';

type LogoProps = Omit<React.ComponentProps<typeof Image>, 'src' | 'alt'>;

export function Logo(props: LogoProps) {
  return (
    <Image
      src="/logo.png"
      alt="Dubai City Frisbee Golf Club Logo"
      width={130}
      height={130}
      {...props}
      className={cn('w-auto', props.className)}
    />
  );
}
