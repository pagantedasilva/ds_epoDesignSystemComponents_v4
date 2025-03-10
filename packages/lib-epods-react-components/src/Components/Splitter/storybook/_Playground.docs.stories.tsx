import { Primary, ArgsTable, PRIMARY_STORY } from '@storybook/addon-docs';
import React from 'react';
import { Splitter, SplitterPanel } from '..';
import { Decorator } from '../../../Utilities/Storybook/DocsDecorator';
import { ISmartProps } from '../types';
import { examplesJson } from './config//DocsConfig';
import { argTypes } from './config/argTypes';

export default {
  title: 'Navigation/Splitter',
  component: Splitter,
  argTypes,
  parameters: {
    ...Decorator(Primary, ArgsTable, PRIMARY_STORY, examplesJson, {}, argTypes),
  },
};

export const PlaygroundLite = ({
  layout = 'horizontal',
  gutterSize = 1,
  stateKey,
  stateStorage,
  step = 5,
  unstyled = false,
  allowResize = true,
}: ISmartProps) => {
  return (
    <div className="p-m" style={{ height: '400px', width: '100%' }}>
      <Splitter
        allowResize={allowResize}
        layout={layout}
        gutterSize={gutterSize}
        stateKey={stateKey}
        stateStorage={stateStorage}
        step={step}
        unstyled={unstyled}
        style={{ height: '100%' }}
      >
        <SplitterPanel>
          <div className="p-m overflow-auto h-100">
            <h3>Panel 1</h3>
            <p>This is the content of the first panel. Try resizing the panels by dragging the divider.</p>
          </div>
        </SplitterPanel>
        <SplitterPanel>
          <div className="p-m overflow-auto h-100">
            <h3>Panel 2</h3>
            <p>This is the content of the second panel. Resize the panels to see the effect.</p>
          </div>
        </SplitterPanel>
      </Splitter>
    </div>
  );
};
