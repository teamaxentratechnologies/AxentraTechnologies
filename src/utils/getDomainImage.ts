/**
 * Returns a local image URL if bundled, or empty string to render
 * resilient category-styled CSS gradient cards with zero external
 * third-party image dependencies (no broken Unsplash requests).
 */
export function getDomainImage(_id: string): string {
  return '';
}

export function getDomainGradient(category?: string): string {
  switch (category) {
    case 'Software':
      return 'from-slate-900 via-indigo-950 to-slate-800';
    case 'Data':
      return 'from-slate-900 via-sky-950 to-slate-800';
    case 'Core':
      return 'from-zinc-900 via-neutral-800 to-slate-900';
    case 'Design & Cloud':
      return 'from-slate-900 via-blue-950 to-indigo-950';
    default:
      return 'from-slate-900 via-slate-800 to-zinc-900';
  }
}
