/* eslint-disable no-script-url */
import React from 'react';

import { Breadcrumbs } from '..';
import { Link } from '../../Link';
import { getStorybookBaseTableConfig } from '../../../Utilities/types/SharedProps';
import { Breadcrumbs as _Breadcrumbs } from '..';
import { Breadcrumbs as DSBreadcrumbs } from '..';
import { MIcon } from '../../Icon';

export default {
  title: 'Navigation/Breadcrumbs/Variants/ELIS',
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

export const ELIS = () => {
  interface IBreadcrumb {
    id: string;
    label: string;
  }

  const breadcrumbs: IBreadcrumb[] = [
    {
      id: 'home',
      label: 'Home',
    },
    {
      id: 'people',
      label: 'People & Communities',
    },
  ];

  const [value, setValue] = React.useState<IBreadcrumb>({ id: 'people', label: 'People & Communities' });

  const isCurrentPath = (currentPath: string, path: string): boolean => {
    return currentPath === path;
  };

  return (
    <div className="p-s">
      <DSBreadcrumbs
        overrides={{
          Separator: {
            component: () => {
              return (
                <MIcon
                  icon="trending_flat"
                  style={{
                    marginLeft: '10px',
                    marginRight: '10px',
                    fontWeight: '400',
                    fontSize: '20px',
                    color: '#cccccc',
                  }}
                ></MIcon>
              );
            },
          },
        }}
      >
        {breadcrumbs.map(({ id, label }: IBreadcrumb) => (
          <Link
            href="javascript:void(0)"
            as="button"
            aria-label={label}
            onClick={() => setValue({ id, label })}
            style={
              isCurrentPath(value.id, id)
                ? { borderBottom: '3px solid #066AE3', fontWeight: 600 }
                : { borderBottomColor: 'transparent', color: '#546E7A', fontWeight: 600 }
            }
            key={id}
          >
            {label}
          </Link>
        ))}
      </DSBreadcrumbs>
    </div>
  );
};
