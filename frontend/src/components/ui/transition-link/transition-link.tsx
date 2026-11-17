'use client';

import Link from 'next/link';
import type { ComponentProps, MouseEvent } from 'react';
import { useTransitionApi } from '@/components/layout/page-transition/transition-context';

type TransitionLinkProps = Omit<ComponentProps<typeof Link>, 'href'> & { href: string };

function isPlainClick(event: MouseEvent<HTMLAnchorElement>) {
  return event.button === 0 && !event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey;
}

export const TransitionLink = ({ href, onClick, ...props }: TransitionLinkProps) => {
  const transition = useTransitionApi();

  const handleClick = (event: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(event);
    if (!transition || event.defaultPrevented || !isPlainClick(event)) return;
    event.preventDefault();
    transition.navigate(href);
  };

  return <Link href={href} onClick={handleClick} {...props} />;
};
