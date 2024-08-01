import { ArgsTable, PRIMARY_STORY, Primary } from '@storybook/addon-docs';
import React from 'react';
import { C5, C6, H1, H2, H3, H4, H5, H6 } from '..';
import { playgroundStyles } from '../../../Utilities/utils/Storybook/Customs';
export default {
  title: 'Typography/Headings',
  argTypes: {
    styles: {
      table: { category: 'Theme and Layout' },
      control: {
        type: 'select',
        options: ['P', 'H1', 'H2', 'H3', 'H4', 'H5', 'H6', 'C5', 'C5s', 'C6'],
      },
    },
  },
  parameters: {
    docs: {
      page: () => (
        <div className="docstable">
          <style>{playgroundStyles}</style>
          <Primary />
          <ArgsTable story={PRIMARY_STORY} />
        </div>
      ),
    },
  },
};

export const Headings = (args: any) => {
  return (
    <div className="m-l p-l">
      <H1 {...args}>Header 1</H1>
      <H2 {...args}>Header 2</H2>
      <H3 {...args}>Header 3</H3>
      <H4 {...args}>Header 4</H4>
      <H5 {...args}>Header 5</H5>
      <H6 {...args}>Header 6</H6>
      <C5 {...args}>C5</C5>
      <C6 {...args}>C6</C6>
    </div>
  );
};
