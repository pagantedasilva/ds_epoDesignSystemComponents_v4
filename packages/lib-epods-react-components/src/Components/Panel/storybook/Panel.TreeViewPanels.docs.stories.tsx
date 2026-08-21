import React from 'react';

import { Panel } from '..';
import { Accordion } from '../../Accordion';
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

  // Each group of sibling panels is wrapped in its own Accordion so the headers
  // within that level support Arrow Up / Arrow Down navigation. The tree-view
  // look is kept with the phantom theme + hasTreeViewLine on the nested panels.
  const renderLevel2 = () => (
    <Accordion size="compact">
      <Panel accordionList theme="phantom" hasTreeViewLine title={nestedLevel2Title}>
        {placeholder}
      </Panel>
      <Panel accordionList theme="phantom" hasTreeViewLine title={nestedLevel2Title}>
        {placeholder}
      </Panel>
      <Panel accordionList theme="phantom" hasTreeViewLine hideSeparator title={nestedLevel2Title}>
        {placeholder}
      </Panel>
    </Accordion>
  );

  const renderLevel1 = () => (
    <Accordion size="compact">
      <Panel accordionList theme="phantom" hasTreeViewLine title={nestedLevel1Title}>
        {renderLevel2()}
      </Panel>
      <Panel accordionList theme="phantom" hasTreeViewLine title={nestedLevel1Title}>
        {placeholder}
      </Panel>
      <Panel accordionList theme="phantom" hasTreeViewLine hideSeparator title={nestedLevel1Title}>
        {placeholder}
      </Panel>
    </Accordion>
  );

  return (
    <div className="p-m my-0" style={{ width: '500px' }}>
      <Accordion size="compact" rounded="rounded">
        <Panel accordionList title={title}>
          {placeholder}
        </Panel>

        <Panel accordionList title={title}>
          {renderLevel1()}
        </Panel>

        <Panel accordionList title={title}>
          {placeholder}
        </Panel>
      </Accordion>
    </div>
  );
};
