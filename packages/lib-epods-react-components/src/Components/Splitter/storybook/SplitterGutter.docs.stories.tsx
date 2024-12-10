import { Primary } from '@storybook/addon-docs';
import React, { SyntheticEvent } from 'react';
import { Splitter } from '..';
import { playgroundStyles } from '../../../Utilities/utils/Storybook/Customs';

export default {
  title: 'Navigation/Splitter/Splitter Gutter/Double Click',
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

export const DoubleClick = () => {
  const doubleClickHandler = (e: SyntheticEvent) => {};

  return (
    <div className="p-m" style={{ height: '400px', width: '100%' }}>
      <Splitter style={{ height: '100%' }} layout="horizontal" dblClickHandler={doubleClickHandler}>
        <div style={{ width: '300px' }}>
          <h3>Panel 1</h3>
          <p>This panel has a fixed width of 300px and cannot be resized to a width smaller than 300px.</p>
        </div>
        <div>
          <h3>Panel 2</h3>
          <p>This panel has no explicit minumum size.</p>
        </div>
      </Splitter>
    </div>
  );
};
