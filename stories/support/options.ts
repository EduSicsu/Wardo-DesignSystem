import type { Condition, Hierarchy, Size, Tone, WardoTheme } from '../../src';

export const themes: { value: WardoTheme; title: string }[] = [
  { value: 'wardo-light', title: 'Wardo Light' }, { value: 'wardo-dark', title: 'Wardo Dark' },
  { value: 'ocean-light', title: 'Ocean Light' }, { value: 'ocean-dark', title: 'Ocean Dark' },
  { value: 'orchid-light', title: 'Orchid Light' }, { value: 'orchid-dark', title: 'Orchid Dark' },
  { value: 'ember-light', title: 'Ember Light' }, { value: 'ember-dark', title: 'Ember Dark' },
  { value: 'cloud-light', title: 'Cloud Light' }, { value: 'cloud-dark', title: 'Cloud Dark' },
];
/** The older names Chonky and Hero are aliases of 3XL and 4XL, so they are not repeated here. */
export const sizes: Size[] = ['XS', 'S', 'M', 'L', 'XL', '2XL', '3XL', '4XL'];
export const conditions: Condition[] = ['normal', 'serious', 'chonky'];
export const hierarchies: Hierarchy[] = ['primary', 'secondary', 'tertiary', 'tonal', 'text'];
export const tones: Tone[] = ['default', 'confirmation', 'warning', 'error', 'neutral'];
export const title = (value: string) => value.charAt(0).toUpperCase() + value.slice(1).replaceAll('-', ' ');

export const sizeControl = { control: 'select', options: sizes } as const;
export const conditionControl = { control: 'inline-radio', options: conditions } as const;
/** For props that take React nodes, which a text control cannot edit usefully. */
export const noControl = { control: false } as const;

export const disciplines = [
  { id: 'design', label: 'Design' }, { id: 'engineering', label: 'Engineering' }, { id: 'research', label: 'Research' },
];
export const disciplinesWithDisabled = [...disciplines, { id: 'legal', label: 'Legal', disabled: true }];
