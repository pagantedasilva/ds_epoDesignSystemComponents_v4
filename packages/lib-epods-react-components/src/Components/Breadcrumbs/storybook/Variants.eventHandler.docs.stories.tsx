import React from 'react';
import { Breadcrumbs, BreadcrumbsProps } from '..';
import { IItems } from '../types';

const items: IItems[] = [
  { home: true, href: 'https://example.com' },
  { label: 'Link 1', href: 'https://example.com/1' },
  { label: 'Link 2', href: 'https://example.com/2' },
  {
    icon: 'search',
    label: 'Link 3',
    href: 'https://example.com/3',
  },
  {
    label: 'Link 4',
  },
  {
    label: 'Link 5',
    href: 'https://example.com/5',
  },
  {
    label: 'Link 6',
    href: 'https://example.com/6',
  },
  {
    label: 'Link 7',
  },
  {
    label: 'Link 8',
    href: 'https://example.com/8',
  },
];

export default {
  title: 'Navigation/Breadcrumbs/Variants/EventHandler',
  component: Breadcrumbs,
  argTypes: {
    items: {
      table: {
        category: 'Content',
        type: {
          summary: `{
                    home?: boolean;
                    icon?: string;
                    label?: string;
                    ellipsis?: boolean;
                    href?: string;
                }[]`,
        },
      },
      defaultValue: items,
      control: { type: 'object' },
    },
  },
};
export const EventHandler = ({ items: breadCrumbsItems }: BreadcrumbsProps) => {
  return (
    <div className="p-s">
      <Breadcrumbs
        items={breadCrumbsItems}
        collapsePopover
        collapse
        onNavigate={(item) => {
          console.log('Item href: ', item.href);
        }}
      />
    </div>
  );
};
