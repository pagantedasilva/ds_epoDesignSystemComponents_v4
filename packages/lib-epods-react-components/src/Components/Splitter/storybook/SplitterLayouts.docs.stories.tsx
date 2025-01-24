import { Primary } from '@storybook/addon-docs';
import React from 'react';
import { Splitter } from '..';
import { playgroundStyles } from '../../../Utilities/utils/Storybook/Customs';

export default {
  title: 'Navigation/Splitter/Splitter Layouts',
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

export const SplitterLayouts = () => {
  return (
    <div className="p-m" style={{ height: '700px', width: '100%' }}>
      <Splitter style={{ height: '50%' }} layout="horizontal">
        <div className="p-m overflow-auto h-100">
          <h3>Panel 1</h3>
          <p>This is the content of the first horizontal panel.</p>
        </div>
        <div className="p-m overflow-auto h-100">
          <h3>Panel 2</h3>
          <p>This is the content of the second horizontal panel. Resize the panels to see the effect.</p>
        </div>
      </Splitter>
      <br />
      <Splitter style={{ height: '50%' }} layout="vertical">
        <div className="p-m overflow-auto h-100">
          <h3>Panel 1</h3>
          <p>This is the content of the first vertical panel.</p>
        </div>
        <div className="p-m overflow-auto h-100">
          <h3>Panel 2</h3>
          <p>This is the content of the second vertical panel. Resize the panels to see the effect.</p>
        </div>
      </Splitter>
    </div>
  );
};
