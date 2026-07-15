import React from 'react';
import { C4, C5, C6, H1, H2, H3, H4, H5, H6 } from '..';
import { headingsArgTypes, MARGIN_BOTTOM_DEPRECATION_NOTE } from './config/argTypes';
import { maxWidthMap } from '../styles';

export default {
  title: 'Typography/Headings',
  argTypes: headingsArgTypes,
  parameters: {
    docs: {
      description: {
        component: MARGIN_BOTTOM_DEPRECATION_NOTE,
      },
    },
  },
};

export const Headings = (args: any) => {
  return (
    <div className="m-l p-l">
      <H1 {...args}>Header 1 with bold style by default</H1>
      <H2 {...args}>Header 2 with bold style by default</H2>
      <H3 {...args}>Header 3 with bold style by default</H3>
      <H4 {...args}>Header 4 with semibold style by default</H4>
      <H5 {...args}>Header 5 with semibold style by default</H5>
      <H6 {...args}>Header 6 with semibold style by default</H6>
      <C4 {...args}>C4 with regular style by default</C4>
      <C5 {...args}>C5 with regular style by default</C5>
      <C6 {...args}>C6 with regular style by default</C6>
    </div>
  );
};

export const HeadingsWithLimitWidth = () => {
  return (
    <div className="m-l p-l" style={{ background: 'var(--epods--color-bg-heading)' }}>
      <H1 limitWidth>Header 1 with limitWidth - recommended Max line width is {maxWidthMap.H1} (840px)</H1>
      <H2 limitWidth>Header 2 with limitWidth - recommended Max line width is {maxWidthMap.H2} (720px)</H2>
      <H3 limitWidth>Header 3 with limitWidth - recommended Max line width is {maxWidthMap.H3} (660px)</H3>
      <H4 limitWidth>Header 4 with limitWidth - recommended Max line width is {maxWidthMap.H4} (540px)</H4>
      <H5 limitWidth>Header 5 with limitWidth - recommended Max line width is {maxWidthMap.H5} (480px)</H5>
      <H6 limitWidth>Header 6 with limitWidth - recommended Max line width is {maxWidthMap.H6} (390px)</H6>
    </div>
  );
};

export const HeadingsWithCustomStyles = () => {
  return (
    <div className="m-l p-l">
      <H1 className="text-semibold">Header 1 with semibold style</H1>
      <H2 className="text-regular">Header 2 with regular style</H2>
      <H3 className="text-semibold">Header 3 with semibold style</H3>
      <H4 className="text-bold">Header 4 with bold style</H4>
      <H5 className="text-regular">Header 5 with regular style</H5>
    </div>
  );
};
