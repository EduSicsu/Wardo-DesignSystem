import type { ReactNode } from 'react';

export const Row = ({ children }: { children: ReactNode }) => <div className="story-row">{children}</div>;
export const Stack = ({ children, width }: { children: ReactNode; width?: string }) => <div className="story-stack" style={{ maxWidth: width }}>{children}</div>;
export const Grid = ({ children }: { children: ReactNode }) => <div className="story-grid">{children}</div>;
/** A captioned example inside a variant matrix. */
export const Specimen = ({ label, children }: { label: string; children: ReactNode }) => (
  <div className="story-specimen"><span className="story-label">{label}</span>{children}</div>
);
/** Keeps fields and lists at a realistic reading width. */
export const Narrow = ({ children, width = '24rem' }: { children: ReactNode; width?: string }) => <div style={{ maxWidth: width }}>{children}</div>;
