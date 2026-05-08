/**
 * Figma Code Connect mapping for TabsAdvanced component
 *
 * Connected to: UI-kit-v4 Tabs/Solid variant
 *
 * TabsAdvanced provides tabs with visible borders around each tab (solid style).
 * Use phantom={false} to show borders, phantom={true} for borderless style.
 *
 * | prop      | comment                                                                                                                                                                                                            |
 * |-----------|--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
 * | createTab | In Figma this prop adds not only the ability to create new tabs but also adds arrows for scrolling. In code these two features are separated, where arrows for scrolling are controlled by arrows prop which is exclusive to Tabs component. |
 * | phantom   | Missing in Figma - hardcoded to false for solid variant.                                                                                                                                                          |
 */

import React from 'react';
import { figma } from '@figma/code-connect';
import { TabsAdvanced } from './index';

// Tabs/Solid - TabsAdvanced with phantom=false shows borders around tabs
figma.connect(
  TabsAdvanced,
  'https://www.figma.com/design/KRK4WtwAS1NDOnHg1E3wU4/UI-kit-v4?node-id=1339-254025&t=C26OyOVYCOBPPGHv-0',
  {
    imports: ["import { TabsAdvanced } from '@epo/epods-react-components/lib/Components/TabsAdvanced'"],
    props: {
      size: figma.enum('size', {
        mini: 'mini',
        compact: 'compact',
        default: 'default',
      }),
      createTab: figma.boolean('isScrollable'),
      hasActions: figma.boolean('hasActions'),
    },
    example: ({ size, createTab, hasActions }) => {
      const [activeItemId, setActiveItemId] = React.useState('1');

      return (
        <TabsAdvanced
          size={size}
          phantom={false}
          allowCreate={createTab}
          showOptions={hasActions}
          activeItemId={activeItemId}
          activateTab={(id) => setActiveItemId(id.toString())}
          swapSession={() => {}}
          items={[
            { id: '1', name: 'Tab 1', editName: () => {} },
            { id: '2', name: 'Tab 2', editName: () => {} },
            { id: '3', name: 'Tab 3', editName: () => {} },
          ]}
        />
      );
    },
  }
);
