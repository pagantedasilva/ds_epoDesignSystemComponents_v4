import { ArgTypes } from '@storybook/react';
import { DropdownButtonProps } from '../../types';

export const argTypes = {
  size: {
    description: 'Defines the size of the list items in the dropdown.',
    table: {
      category: 'Layout and content',
      type: {
        summary: '"regular" | "dense"',
      },
      defaultValue: {
        summary: 'regular',
      },
    },
    control: {
      type: 'select',
      options: ['regular', 'dense'],
    },
    defaultValue: 'regular',
  },
  buttonComponent: {
    description: 'A button component that opens a dropdown.',
    table: {
      category: 'Content',
      type: {
        summary: 'ReactNode',
      },
    },
  },
  items: {
    description: 'The array of items to pass to the DropdownButton component.',
    table: {
      category: 'Content',
      type: {
        summary: 'IMenuItem[]',
      },
    },
  },
  overrides: {
    description: 'Overrides for different elements of the DropdownButton component.',
    table: {
      category: 'Content',
      type: {
        summary: 'MenuContextOverrides',
      },
    },
  },
  stylesOverrides: {
    description: 'Styles overrides for different elements of the DropdownButton component.',
    table: {
      category: 'Content',
      type: {
        summary: 'IStylesOverrides',
      },
    },
  },
  onClick: {
    description: 'onClick handler for the single item.',
    table: {
      category: 'Content',
      type: {
        summary: '({ event, item }: TOnClick) => void',
      },
    },
  },
  floatingOverrides: {
    description: 'Overrides for the Floating UI hooks.',
    table: {
      category: 'Content',
      type: {
        summary: 'IFloatingOverrides',
      },
    },
  },
} satisfies ArgTypes<DropdownButtonProps>;
