/**
 * Figma Code Connect mapping for Tabs component
 *
 * Connected to: UI-kit-v4 Tabs component (Phantom variants)
 *
 * Two variants:
 * - Tabs/Phantom/Horizontal → Tabs component (headerColor=false, orientation=horizontal)
 * - Tabs/Phantom/Vertical → Tabs component (headerColor=false, orientation=vertical)
 *
 * Note: Tabs/Solid variant is mapped in TabsAdvanced.figma.tsx since it uses
 * a different component (TabsAdvanced) that supports borders.
 *
 * | prop        | comment                                                                                                                                                                                             |
 * |-------------|-----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
 * | large       | Missing in Figma but is present in code.                                                                                                                                                            |
 * | arrows      | isScrollable in Figma adds not only arrows for scrolling but also "+ New tab" button. In code these two features are separated, where "+ New tab" button is triggered by allowCreate prop which is exclusive to TabsAdvanced component. |
 * | orientation | Missing in Figma but present in code and components are rather split into 2 separate components for horizontal and vertical orientation.                                                            |
 * | disabled    | Missing in Figma but is present in code.                                                                                                                                                            |
 * | reverse     | Missing in Figma but is present in code.                                                                                                                                                            |
 * | headerColor | Missing in Figma but is present in code.                                                                                                                                                            |
 * | noUnderline | Missing in Figma but is present in code.                                                                                                                                                            |
 */

import React from 'react';
import { figma } from '@figma/code-connect';
import { Tabs } from './index';

// Tabs/Phantom/Horizontal
figma.connect(
  Tabs,
  'https://www.figma.com/design/KRK4WtwAS1NDOnHg1E3wU4/UI-kit-v4?node-id=1339-251741&t=C26OyOVYCOBPPGHv-0',
  {
    imports: ["import { Tabs } from '@epo/epods-react-components/lib/Components/Tabs'"],
    props: {
      size: figma.enum('size', {
        mini: 'mini',
        compact: 'compact',
        default: 'default',
      }),
      arrows: figma.boolean('isScrollable'),
    },
    example: ({ size, arrows }) => {
      return (
        <Tabs
          size={size}
          headerColor={false}
          orientation="horizontal"
          arrows={arrows}
          items={[
            { content: <div>Tab 1 content</div>, value: '1', title: 'Tab 1' },
            { content: <div>Tab 2 content</div>, value: '2', title: 'Tab 2' },
            { content: <div>Tab 3 content</div>, value: '3', title: 'Tab 3' },
          ]}
        />
      );
    },
  }
);

// Tabs/Phantom/Vertical
figma.connect(
  Tabs,
  'https://www.figma.com/design/KRK4WtwAS1NDOnHg1E3wU4/UI-kit-v4?node-id=1339-253590&t=C26OyOVYCOBPPGHv-0',
  {
    imports: ["import { Tabs } from '@epo/epods-react-components/lib/Components/Tabs'"],
    props: {
      size: figma.enum('size', {
        mini: 'mini',
        compact: 'compact',
        default: 'default',
      }),
    },
    example: ({ size }) => {
      return (
        <Tabs
          size={size}
          headerColor={false}
          orientation="vertical"
          items={[
            { content: <div>Tab 1 content</div>, value: '1', title: 'Tab 1' },
            { content: <div>Tab 2 content</div>, value: '2', title: 'Tab 2' },
            { content: <div>Tab 3 content</div>, value: '3', title: 'Tab 3' },
          ]}
        />
      );
    },
  }
);
