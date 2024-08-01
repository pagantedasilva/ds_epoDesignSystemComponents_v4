import React from 'react';

import { Button } from '../../Button';
import { CardFooter } from '../view';
import { PlaceholderComponent, playgroundStyles } from '../../../Utilities/utils/Storybook/Customs';
import { Primary, ArgsTable, PRIMARY_STORY } from '@storybook/addon-docs/blocks';
import { Card, CardProps } from '..';

export default {
  title: 'Drupal/Information/Card',
  component: Card,
  argTypes: {
    icon: { table: { category: 'Theme and layout' }, defaultValue: 'home' },
    header: { table: { category: 'Content' }, defaultValue: 'Card title' },
    hideHeader: { table: { category: 'Theme and layout' } },
    headerEllipsis: { table: { category: 'Theme and layout' } },
    headerBackground: { table: { category: 'Theme and layout' } },
    expanded: { table: { disable: true } },
    hideSeparator: { table: { category: 'Theme and layout' } },
    children: { table: { disable: true } },
    id: { table: { disable: true } },
    ref: { table: { disable: true } },
    className: { table: { disable: true } },
    contentProps: { table: { disable: true } },
    contentStyles: { table: { disable: true } },
    'root-ref': { table: { disable: true } },
    'root-role': { table: { disable: true } },
    'root-tabindex': { table: { disable: true } },
    'root-props': { table: { disable: true } },
  },
  parameters: {
    epo: 'drupal-playground',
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

export const PlaygroundLite = ({ header = 'Card title', icon = 'home', ...args }: CardProps) => {
  return (
    <div
      className="p-m my-0"
      style={{
        height: '300px',
        width: '500px',
      }}
    >
      <Card header={header} {...args} icon={icon}>
        <div className="d-flex justify-content-between">
          <PlaceholderComponent className="mt-0 mb-0" />
          <img width="250px" className="ml-s" src="https://picsum.photos/130" alt="an abstract background" />
        </div>
      </Card>
    </div>
  );
};
