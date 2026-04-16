import React from 'react';

import { Panel, StatefulPanel } from '..';
import { PlaceholderComponent, playgroundStyles } from '../../../Utilities/utils/Storybook/Customs';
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
  const title = 'Panel header';

  return (
    <div className="p-m my-0" style={{ width: '500px', height: '250px' }}>
      <div className="p-m my-0" style={{ width: '500px', height: '250px' }}>
        <StatefulPanel size="compact" rounded="rounded-first" hideBorderBottom title={title}>
          <PlaceholderComponent className="mt-0 mb-0" />
        </StatefulPanel>

        <StatefulPanel size="compact" rounded="rounded-0" hideBorderBottom title={title}>
          <StatefulPanel size="compact" hideBorderBottom title={'Nested lvl 1'} theme="phantom" hasTreeViewLine>
            <StatefulPanel size="compact" hideBorderBottom title={'Nested lvl 2'} theme="phantom" hasTreeViewLine>
              <PlaceholderComponent className="mt-0 mb-0" />
            </StatefulPanel>

            <StatefulPanel
              size="compact"
              rounded="rounded-0"
              hideBorderBottom
              title={'Nested lvl 2'}
              theme="phantom"
              hasTreeViewLine
            >
              <PlaceholderComponent className="mt-0 mb-0" />
            </StatefulPanel>

            <StatefulPanel size="compact" title={'Nested lvl 2'} theme="phantom" hasTreeViewLine hideSeparator>
              <PlaceholderComponent className="mt-0 mb-0" />
            </StatefulPanel>
          </StatefulPanel>

          <StatefulPanel
            size="compact"
            rounded="rounded-0"
            hideBorderBottom
            title={'Nested lvl 1'}
            theme="phantom"
            hasTreeViewLine
          >
            <PlaceholderComponent className="mt-0 mb-0" />
          </StatefulPanel>

          <StatefulPanel size="compact" title={'Nested lvl 1'} theme="phantom" hasTreeViewLine hideSeparator>
            <PlaceholderComponent className="mt-0 mb-0" />
          </StatefulPanel>
        </StatefulPanel>

        <StatefulPanel size="compact" rounded="rounded-last" title={title}>
          <PlaceholderComponent className="mt-0 mb-0" />
        </StatefulPanel>
      </div>
    </div>
  );
};
