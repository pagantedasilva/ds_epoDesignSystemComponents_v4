export const sizeVariables = {
  '--epods--font-size-p': '16px',
  '--epods--font-size-h1': '28px',
  '--epods--font-size-h2': '24px',
  '--epods--font-size-h3': '22px',
  '--epods--font-size-h4': '18px',
  '--epods--font-size-h5': '16px',
  '--epods--font-size-h6': '14px',
  '--epods--font-size-link': '16px',
  '--epods--font-size-c5': '16px',
  '--epods--font-size-c5s': '16px',
  '--epods--font-size-c6': '14px',

  '--epods--line-height-p': '24px',
  '--epods--line-height-h1': '42px',
  '--epods--line-height-h2': '30px',
  '--epods--line-height-h3': '28px',
  '--epods--line-height-h4': '24px',
  '--epods--line-height-h5': '22px',
  '--epods--line-height-h6': '18px',
  '--epods--line-height-link': '22px',
  '--epods--line-height-c5': '22px',
  '--epods--line-height-c5s': '19.5px',
  '--epods--line-height-c6': '18px',

  '--epods--space-inset-xxxs': '2px',
  '--epods--space-inset-xxs': '2px',
  '--epods--space-inset-xs': '4px',
  '--epods--space-inset-xs2': '4px',
  '--epods--space-inset-s': '8px',
  '--epods--space-inset-s2': '12px',
  '--epods--space-inset-s3': '14px',
  '--epods--space-inset-m': '16px',
  '--epods--space-inset-m1': '20px',
  '--epods--space-inset-m2': '24px',
  '--epods--space-inset-l': '32px',
  '--epods--space-inset-xl': '64px',
  '--epods--space-inset-xxl': '64px',

  '--epods--icon-x-small': '16px',
  '--epods--icon-small': '18px',
  '--epods--icon-size-small': '18px',
  '--epods--icon-medium': '24px',
  '--epods--icon-medium-2': '26px',
  '--epods--icon-large': '36px',
  '--epods--icon-x-large': '48px',

  '--epods--border-radius': '4px',
  '--epods--border-radius-sm': '2px',
  '--epods--border-radius-lg': '8px',
  '--epods--border-radius-badge': '8px',
  '--epods--border-radius-tag': '12px',
};

//TO DO: consider to replace these data with some generated one.
//Currently impossible because component data is strictly coupled with this structure
//Requries update in components Components variables/Basics/Button/Spacing
export const spacing = [
  { label: 'inset-xxxs', id: 'var(--epods--space-inset-xxxs)' },
  { label: 'inset-xxs', id: 'var(--epods--space-inset-xxs)' },
  { label: 'inset-xs', id: 'var(--epods--space-inset-xs)' },
  { label: 'inset-xs2', id: 'var(--epods--space-inset-xs2)' },
  { label: 'inset-s', id: 'var(--epods--space-inset-s)' },
  { label: 'inset-s2', id: 'var(--epods--space-inset-s2)' },
  { label: 'inset-s3', id: 'var(--epods--space-inset-s3)' },
  { label: 'inset-m', id: 'var(--epods--space-inset-m)' },
  { label: 'inset-m1', id: 'var(--epods--space-inset-m1)' },
  { label: 'inset-m2', id: 'var(--epods--space-inset-m2)' },
  { label: 'inset-l', id: 'var(--epods--space-inset-l)' },
  { label: 'inset-xl', id: 'var(--epods--space-inset-xl)' },
  { label: 'inset-xxl', id: 'var(--epods--space-inset-xxl)' },
];

export const fonts = [
  { label: 'font-size-p', id: 'var(--epods--font-size-p)' },
  { label: 'font-size-h1', id: 'var(--epods--font-size-h1)' },
  { label: 'font-size-h2', id: 'var(--epods--font-size-h2)' },
  { label: 'font-size-h3', id: 'var(--epods--font-size-h3)' },
  { label: 'font-size-h4', id: 'var(--epods--font-size-h4)' },
  { label: 'font-size-h5', id: 'var(--epods--font-size-h5)' },
  { label: 'font-size-h6', id: 'var(--epods--font-size-h6)' },
  { label: 'font-size-link', id: 'var(--epods--font-size-link)' },
  { label: 'font-size-c5', id: 'var(--epods--font-size-c5)' },
  { label: 'font-size-c5s', id: 'var(--epods--font-size-c5s)' },
  { label: 'font-size-c6', id: 'var(--epods--font-size-c6)' },
  { label: 'font-base', id: 'var(--epods--font-base)' },
  { label: 'font-base-semibold', id: 'var(--epods--font-base-semibold)' },
  { label: 'font-base-bold', id: 'var(--epods--font-base-bold)' },
];

export const lineHeights = [
  { label: 'line-height-p', id: 'var(--epods--line-height-p)' },
  { label: 'line-height-h1', id: 'var(--epods--line-height-h1)' },
  { label: 'line-height-h2', id: 'var(--epods--line-height-h2)' },
  { label: 'line-height-h3', id: 'var(--epods--line-height-h3)' },
  { label: 'line-height-h4', id: 'var(--epods--line-height-h4)' },
  { label: 'line-height-h5', id: 'var(--epods--line-height-h5)' },
  { label: 'line-height-h6', id: 'var(--epods--line-height-h6)' },
  { label: 'line-height-link', id: 'var(--epods--line-height-link)' },
  { label: 'line-height-c5', id: 'var(--epods--line-height-c5)' },
  { label: 'line-height-c5s', id: 'var(--epods--line-height-c5s)' },
  { label: 'line-height-c6', id: 'var(--epods--line-height-c6)' },
];

export const iconography = [
  { label: 'icon-x-small', id: 'var(--epods--icon-x-small)' },
  { label: 'icon-small', id: 'var(--epods--icon-small)' },
  { label: 'icon-size-small', id: 'var(--epods--icon-size-small)' },
  { label: 'icon-medium', id: 'var(--epods--icon-medium)' },
  { label: 'icon-medium-2', id: 'var(--epods--icon-medium-2)' },
  { label: 'icon-large', id: 'var(--epods--icon-large)' },
  { label: 'icon-x-large', id: 'var(--epods--icon-x-large)' },
];

export const borders = [
  { label: 'border-radius', id: 'var(--epods--border-radius)' },
  { label: 'border-radius-sm', id: 'var(--epods--border-radius-sm)' },
  { label: 'border-radius-lg', id: 'var(--epods--border-radius-lg)' },
  { label: 'border-radius-badge', id: 'var(--epods--border-radius-badge)' },
  { label: 'border-radius-tag', id: 'var(--epods--border-radius-tag)' },
  { label: 'border-width', id: 'var(--epods--border-width)' },
];
