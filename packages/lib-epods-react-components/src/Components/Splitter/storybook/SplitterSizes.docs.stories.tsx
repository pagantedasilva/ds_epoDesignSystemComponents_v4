import { Primary } from '@storybook/addon-docs';
import React from 'react';
import { Splitter, SplitterPanel } from '..';
import { playgroundStyles } from '../../../Utilities/utils/Storybook/Customs';

export default {
  title: 'Navigation/Splitter/Splitter Sizes',
  component: Splitter,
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

export const SplitterSizes = () => {
  return (
    <div className="p-m" style={{ height: '400px', width: '100%' }}>
      <Splitter style={{ height: '100%' }} layout="horizontal">
        <SplitterPanel minSize={30}>
          <div className="p-m overflow-auto h-100">
            <h3>Panel 1</h3>
            <p>
              This panel has a fixed width of <b>30%</b> and cannot be resized to a width smaller than <b>30%</b>.
            </p>
          </div>
        </SplitterPanel>
        <SplitterPanel>
          <div className="p-m overflow-auto h-100">
            <h3>Panel 2</h3>
            <p>This panel has no explicit minumum size.</p>
          </div>
        </SplitterPanel>
      </Splitter>
    </div>
  );
};
