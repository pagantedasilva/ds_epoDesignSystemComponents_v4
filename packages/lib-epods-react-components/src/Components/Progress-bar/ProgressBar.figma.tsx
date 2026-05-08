/**
 * Figma Code Connect mapping for ProgressBar component
 *
 * Connected to: UI-kit-v4 ProgressBar component
 * Figma has 2 variants:
 * - ProgressBar/Percentage (with size: basic/large, shows percentage label)
 * - ProgressBar/Storage (without size, shows storage label with speed)
 *
 */

import React from 'react';
import { figma } from '@figma/code-connect';
import { ProgressBar } from './index';

// ProgressBar/Percentage - with size prop
figma.connect(ProgressBar, 'https://www.figma.com/design/KRK4WtwAS1NDOnHg1E3wU4/UI-kit-v4?node-id=3768-212677', {
  imports: ["import { ProgressBar } from '@epo/epods-react-components/lib/Components/Progress-bar'"],
  props: {
    value: figma.enum('progress', {
      '10%': 10,
      '20%': 20,
      '30%': 30,
      '40%': 40,
      '50%': 50,
      '60%': 60,
      '70%': 70,
      '80%': 80,
      '90%': 90,
      '100%': 100,
    }),
    size: figma.enum('size', {
      basic: 'small',
      large: 'large',
    }),
    hasLabel: figma.boolean('hasLabel'),
  },
  example: ({ value, size, hasLabel }) => {
    return (
      <ProgressBar
        value={value}
        size={size}
        showLabel={hasLabel}
        outsideLabel={size === 'small'}
        getProgressLabel={(currentValue, successValue) => `${(currentValue * 100) / successValue}%`}
      />
    );
  },
});

// ProgressBar/Storage - without size, with storage-specific label
// Note: Figma has hasSpeed prop (shows "22 KB/sec") but it's not exposed via API, so showing it in example
figma.connect(ProgressBar, 'https://www.figma.com/design/KRK4WtwAS1NDOnHg1E3wU4/UI-kit-v4?node-id=3780-214615', {
  imports: ["import { ProgressBar } from '@epo/epods-react-components/lib/Components/Progress-bar'"],
  props: {
    value: figma.enum('progress', {
      '10%': 10,
      '20%': 20,
      '30%': 30,
      '40%': 40,
      '50%': 50,
      '60%': 60,
      '70%': 70,
      '80%': 80,
      '90%': 90,
      '100%': 100,
    }),
    hasLabel: figma.boolean('hasLabel'),
  },
  example: ({ value, hasLabel }) => {
    return (
      <ProgressBar
        value={value}
        showLabel={hasLabel}
        outsideLabel
        getProgressLabel={(currentValue, successValue) => (
          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
            <div>
              {currentValue} MB out of {successValue} MB downloaded
            </div>
            <div>22 KB/sec</div>
          </div>
        )}
      />
    );
  },
});
