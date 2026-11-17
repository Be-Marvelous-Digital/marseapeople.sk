export function isNavActive(pathname: string, href: string): boolean {
  return pathname === href || (href === '/kurzy' && pathname.startsWith('/kurz/'));
}

export function sportIdFromPath(pathname: string): string | undefined {
  const match = /^\/kurz\/([^/]+)/.exec(pathname);
  return match?.[1];
}
