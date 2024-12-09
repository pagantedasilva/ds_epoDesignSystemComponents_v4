import { Primary, ArgsTable, PRIMARY_STORY } from '@storybook/addon-docs';
import React from 'react';
import { Splitter } from '..';
import { Decorator } from '../../../Utilities/Storybook/DocsDecorator';
import { ISmartProps } from '../types';
// import { examplesJson, infoDescription } from '../../Dialog/storybook/config/DocsConfig';
import { argTypes } from './config/argTypes';

const examplesJson = [];
const infoDescription = {};

export default {
  title: 'Experimental/Splitter',
  component: Splitter,
  args: {
    story: 'prod',
  },
  argTypes,
  parameters: {
    ...Decorator(Primary, ArgsTable, PRIMARY_STORY, examplesJson, infoDescription, argTypes),
  },
};

export const Playground = ({ layout = 'horizontal' }: ISmartProps) => {
  return (
    <div className="p-m" style={{ height: '400px', width: '100%' }}>
      <Splitter layout={layout} style={{ height: '100%' }}>
        <div>
          <h3>Panel 1</h3>
          <p>This is the content of the first panel. Try resizing the panels by dragging the divider.</p>
        </div>
        <div>
          <h3>Panel 2</h3>
          <p>This is the content of the second panel. Resize the panels to see the effect.</p>
        </div>
      </Splitter>
    </div>
  );
};
