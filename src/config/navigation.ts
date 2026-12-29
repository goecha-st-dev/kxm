export const clientViews = ['home', 'book', 'visits', 'about'] as const;
export const salonViews = ['salon', 'calendar', 'clients', 'inbox', 'more', 'settings'] as const;
export type AppView = typeof clientViews[number] | typeof salonViews[number];
export function readView(hash: string): AppView {
  const value = hash.slice(1);
  return ([...clientViews, ...salonViews] as readonly string[]).includes(value) ? value as AppView : 'home';
}
export function isSalonView(view: AppView): boolean {
  return (salonViews as readonly string[]).includes(view);
}
