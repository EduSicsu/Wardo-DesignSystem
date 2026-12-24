import { fn } from 'storybook/test';
import { Icon, type MenuEntry, type NavigationEntry } from '../../src';

export const menuItems: MenuEntry[] = [
  { id: 'rename', label: 'Rename', onAction: fn() },
  { id: 'duplicate', label: 'Duplicate', description: 'Creates a copy in this folder', onAction: fn() },
  { id: 'export', label: 'Export', children: [{ id: 'pdf', label: 'Export PDF', onAction: fn() }, { id: 'svg', label: 'Export SVG', onAction: fn() }] },
  { id: 'delete', label: 'Delete', disabled: true },
];
export const destinations: NavigationEntry[] = [
  { id: 'home', label: 'Home', href: '#home', icon: <Icon name="home" /> },
  { id: 'events', label: 'Events', href: '#events', icon: <Icon name="events" />, badge: 3, badgeLabel: '3 unread events' },
  { id: 'saved', label: 'Saved', href: '#saved', icon: <Icon name="saved" /> },
  { id: 'profile', label: 'Profile', href: '#profile', icon: <Icon name="profile" />, disabled: true },
];
/** A drawn placeholder, so image stories never depend on the network. */
export const landscape = `data:image/svg+xml,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 300"><rect width="480" height="300" fill="#e9d9c7"/><circle cx="360" cy="90" r="44" fill="#d9683c"/><path d="M0 230 130 120l90 80 70-50 190 130v20H0z" fill="#5c6b4f"/></svg>')}`;
