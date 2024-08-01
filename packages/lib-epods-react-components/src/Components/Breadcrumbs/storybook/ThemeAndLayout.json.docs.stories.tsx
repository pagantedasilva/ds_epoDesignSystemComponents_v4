/* eslint-disable no-script-url */
import React from 'react';

import { Breadcrumbs } from '..';
import { IItems } from '../types';

export default {
  title: 'Navigation/Breadcrumbs/ThemeAndLayout/JSON',
  argTypes: {},
};

export const JSON = () => {
  const values: IItems[] = [
    { home: true, href: 'javascript:void(0)' },
    { label: 'Services', href: 'javascript:void(0)' },
    { label: 'Platforms', href: 'javascript:void(0)' },
    { label: 'Technologies', href: 'javascript:void(0)' },
  ];

  return (
    <div className="p-s">
      <Breadcrumbs items={values} collapse uncollapsedItems={2} />
    </div>
  );
};
