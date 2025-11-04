import type { ArgTypes } from '@storybook/react';

export const argTypes: ArgTypes = {
  size: {
    control: { type: 'select' },
    options: ['compact', 'mini'],
    description: 'Determines the card size, affecting paddings and typography.',
    table: {
      type: { summary: '"compact" | "mini"' },
      defaultValue: { summary: 'compact' },
      category: 'Layout',
    },
  },

  headerTitleContent: {
    control: false,
    description: 'Main title of the card.',
    table: {
      type: { summary: 'ReactNode | string' },
      category: 'Header',
    },
  },

  headerSecondaryContent: {
    control: false,
    description: 'Optional subtitle or secondary content displayed below the title.',
    table: {
      type: { summary: 'ReactNode | string' },
      category: 'Header',
    },
  },

  headerActionButtons: {
    control: false,
    description: 'Custom action buttons displayed on the right side of the card header.',
    table: {
      type: { summary: 'ReactNode' },
      category: 'Header',
    },
  },

  children: {
    control: false,
    description: 'Main body content of the card.',
    table: {
      type: { summary: 'ReactNode | string' },
      category: 'Content',
    },
  },

  footer: {
    control: false,
    description: 'Footer content displayed at the bottom of the card.',
    table: {
      type: { summary: 'ReactNode' },
      category: 'Footer',
    },
  },
};
