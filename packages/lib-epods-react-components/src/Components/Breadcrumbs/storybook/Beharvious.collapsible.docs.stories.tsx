/* eslint-disable no-script-url */
import React from 'react';
import { Breadcrumbs } from '..';
import { IItems } from '../types';
import { playgroundStyles } from '../../../Utilities/utils/Storybook/Customs';
import { Primary, Source } from '@storybook/addon-docs';

export default {
  title: 'Navigation/Breadcrumbs/Behaviours/Collapsible',
  component: Breadcrumbs,
  argTypes: {},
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

export const Collapsible = () => {
  const values: IItems[] = [
    { home: true, href: '#' },
    { label: 'Link 1', href: '#' },
    { label: 'Link 2', href: '#' },
    { label: 'Link 3', href: '#' },
    { label: 'Link 4', href: '#' },
    { label: 'Link 5', href: '#' },
    { label: 'Link 6', href: '#' },
    { label: 'Link 7', href: '#' },
    { label: 'Link 8', href: '#' },
  ];
  return (
    <div className="p-s">
      <Breadcrumbs items={values} collapse={true} />
    </div>
  );
};
