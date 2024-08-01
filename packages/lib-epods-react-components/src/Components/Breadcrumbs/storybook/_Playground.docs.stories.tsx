import { ArgsTable, PRIMARY_STORY, Primary } from '@storybook/addon-docs';
import React from 'react';
import { Breadcrumbs, BreadcrumbsProps } from '..';
import { Decorator } from '../../../Utilities/Storybook/DocsDecorator';
import { examplesJson, infoDescription } from './config/DocsConfig';
import { argTypes } from './config/argTypes';
import { IItems } from '../types';

export default {
  title: 'Navigation/Breadcrumbs',
  component: Breadcrumbs,
  argTypes: argTypes,
  args: {
    story: 'prod',
  },
  parameters: {
    ...Decorator(Primary, ArgsTable, PRIMARY_STORY, examplesJson, infoDescription, argTypes),
  },
};
export const PlaygroundLite = ({ items, uncollapsedItems, collapse, collapsePopover, ...args }: BreadcrumbsProps) => {
  return (
    <div className="p-s">
      <Breadcrumbs
        items={items}
        collapsePopover={collapsePopover}
        uncollapsedItems={uncollapsedItems}
        collapse={collapse}
      />
    </div>
  );
};
