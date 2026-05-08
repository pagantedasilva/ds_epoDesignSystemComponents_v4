/**
 * Figma Code Connect mapping for SplitButton component
 *
 * Connected to: UI-kit-v4 SplitButton component
 * Figma URL: https://www.figma.com/design/KRK4WtwAS1NDOnHg1E3wU4/UI-kit-v4?node-id=2744-182094
 *
 * | prop                              | comment                                                                                                                                                    |
 * |-----------------------------------|------------------------------------------------------------------------------------------------------------------------------------------------------------|
 * | large (size)                      | Missing in Figma but is present in code.                                                                                                                   |
 * | tertiary-phantom, toggle-phantom  | Missing in the Figma's main component but are present in code. Those 2 states are also present in Figma's nested Button component.                        |
 * | items                             | Example items for dropdown menu. Cannot be extracted from Figma, so hardcoded as example.                                                                  |
 */

import React from 'react';
import { figma } from '@figma/code-connect';
import { SplitButton } from './index';

figma.connect(SplitButton, 'https://www.figma.com/design/KRK4WtwAS1NDOnHg1E3wU4/UI-kit-v4?node-id=2744-182094', {
  imports: ["import { SplitButton } from '@epo/epods-react-components/lib/Components/Split-button'"],
  props: {
    size: figma.enum('size', {
      mini: 'mini',
      compact: 'compact',
      default: 'default',
    }),
    type: figma.enum('type', {
      primary: 'primary',
      secondary: 'secondary',
      tertiary: 'tertiary',
      toggle: 'toggle',
    }),
    buttonProps: figma.nestedProps('Button', {
      hasText: figma.boolean('hasText'),
      text: figma.string('text'),
      hasIconLeft: figma.boolean('hasIconLeft'),
      hasIconRight: figma.boolean('hasIconRight'),
      isIconOnly: figma.boolean('isIconOnly'),
      iconBefore: figma.string('hasIconLeft.Icon'),
      iconAfter: figma.string('hasIconRight.Icon'),
      state: figma.enum('state', {
        default: 'default',
        hover: 'hover',
        active: 'active',
        disabled: 'disabled',
      }),
    }),
  },
  example: ({ size, type, buttonProps }) => {
    const label = buttonProps?.hasText && buttonProps.text;

    let labeledBy: 'icon' | 'label' | 'icon-label' = 'label';
    if (buttonProps?.isIconOnly) {
      labeledBy = 'icon';
    } else if ((buttonProps?.hasIconLeft || buttonProps?.hasIconRight) && buttonProps.hasText) {
      labeledBy = 'icon-label';
    } else {
      labeledBy = 'label';
    }

    const isDisabled = buttonProps?.state === 'disabled';

    const items = [
      { id: '001', label: 'Action 1', icon: 'send' },
      { id: '002', label: 'Action 2', icon: false },
      { id: '003', label: 'Action 3', icon: false, disabled: true },
    ];

    return (
      <SplitButton
        size={size}
        theme={type}
        items={items}
        actionButtonProps={{
          children: label || 'Button',
          iconBefore: buttonProps?.iconBefore,
          iconAfter: buttonProps?.iconAfter,
          hideLabel: buttonProps?.isIconOnly,
          disabled: isDisabled,
        }}
      />
    );
  },
});
