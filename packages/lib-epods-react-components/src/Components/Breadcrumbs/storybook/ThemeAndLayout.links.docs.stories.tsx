/* eslint-disable no-script-url */
import React from 'react';

import { Breadcrumbs } from '..';
import { Link } from '../../Link';
import { getStorybookBaseTableConfig } from '../../../Utilities/types/SharedProps';
import { Breadcrumbs as _Breadcrumbs } from '..';

export default {
  title: 'Navigation/Breadcrumbs/ThemeAndLayout/Links',
  component: Breadcrumbs,
  argTypes: {
    collapse: { table: { category: 'Options' }, defaultValue: true },
    uncollapsedItems: { table: { category: 'Options' }, defaultValue: 2 },
    items: { table: { category: 'Content' } },
    children: { table: { category: 'Content' } },
    id: { table: { disable: true } },
    ref: { table: { disable: true } },
    displayHomeIcon: {
      control: { type: 'boolean' },
      table: { category: 'Non-properties' },
    },
    ...getStorybookBaseTableConfig,
  },
  parameters: {
    actions: {
      //argTypesRegex: '^on.*',
      //handles: ['mouseover', 'click .btn'],
    },
    docs: {
      source: {
        // type: 'code' // It shows all code of story not only the button definition
      },
      description: {
        component: '',
      },
    },
  },
};

export const Links = () => {
  return (
    <div className="p-s">
      <Breadcrumbs>
        <Link href="javascript:void(0)">Home</Link>
        <Link href="javascript:void(0)">Services</Link>
        <Link href="javascript:void(0)">Platforms</Link>
        <Link href="javascript:void(0)">Technologies</Link>
      </Breadcrumbs>
    </div>
  );
};
