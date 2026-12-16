/** Control size, matching the Figma "Size" modes. 'Chonky' and 'Hero' are the older names for '3XL' and '4XL'. */
export type Size = 'XS' | 'S' | 'M' | 'L' | 'XL' | '2XL' | '3XL' | '4XL' | 'Chonky' | 'Hero';
/** Control shape, matching the Figma "Shape" modes (sets data-wardo-condition, which also selects data-wardo-shape tokens). */
export type Condition = 'normal' | 'serious' | 'chonky';
export type Hierarchy = 'primary' | 'secondary' | 'tertiary' | 'tonal' | 'text';
export type Tone = 'default' | 'confirmation' | 'warning' | 'error' | 'neutral';
export const cx = (...classes: (string | undefined | false)[]) => classes.filter(Boolean).join(' ');
