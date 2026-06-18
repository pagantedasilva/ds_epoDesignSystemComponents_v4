import React from 'react';

import { Panel, StatefulPanel } from '..';
import { playgroundStyles } from '../../../Utilities/utils/Storybook/Customs';
import { Primary } from '@storybook/addon-docs';

export default {
  title: 'Information/Panel/Patterns',
  component: Panel,

  parameters: {
    docs: {
      page: () => (
        <div className="docstable">
          <style>{playgroundStyles}</style>
          <Primary />
        </div>
      ),
    },
  },
};

export const TreeViewPanels = () => {
  const title = 'Panel title';
  const nestedLevel1Title = 'Nested panel – level 1';
  const nestedLevel2Title = 'Nested panel – level 2';

  const placeholder = 'Use this area to add text, images or videos.';

  return (
    <div className="p-m my-0" style={{ width: '500px', height: '250px' }}>
      <div className="p-m my-0" style={{ width: '500px', height: '250px' }}>
        <StatefulPanel size="compact" rounded="rounded-first" hideBorderBottom title={title}>
          {placeholder}
        </StatefulPanel>

        <StatefulPanel size="compact" rounded="rounded-0" hideBorderBottom title={title}>
          <StatefulPanel size="compact" hideBorderBottom title={nestedLevel1Title} theme="phantom" hasTreeViewLine>
            <StatefulPanel size="compact" hideBorderBottom title={nestedLevel2Title} theme="phantom" hasTreeViewLine>
              {placeholder}
            </StatefulPanel>

            <StatefulPanel
              size="compact"
              rounded="rounded-0"
              hideBorderBottom
              title={nestedLevel2Title}
              theme="phantom"
              hasTreeViewLine
            >
              {placeholder}
            </StatefulPanel>

            <StatefulPanel size="compact" title={nestedLevel2Title} theme="phantom" hasTreeViewLine hideSeparator>
              {placeholder}
            </StatefulPanel>
          </StatefulPanel>

          <StatefulPanel
            size="compact"
            rounded="rounded-0"
            hideBorderBottom
            title={nestedLevel1Title}
            theme="phantom"
            hasTreeViewLine
          >
            {placeholder}
          </StatefulPanel>

          <StatefulPanel size="compact" title={nestedLevel1Title} theme="phantom" hasTreeViewLine hideSeparator>
            {placeholder}
          </StatefulPanel>
        </StatefulPanel>

        <StatefulPanel size="compact" rounded="rounded-last" title={title}>
          {placeholder}
        </StatefulPanel>
      </div>
    </div>
  );
};
