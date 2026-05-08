/**
 * Figma Code Connect mapping for Breadcrumbs component
 *
 * Connected to: UI-kit-v4 Breadcrumbs component
 * Figma URL: https://www.figma.com/design/KRK4WtwAS1NDOnHg1E3wU4/UI-kit-v4?node-id=2041-149638&t=C26OyOVYCOBPPGHv-0
 *
 * | prop  | comment                                                                                                                                                                                                   |
 * |-------|-----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
 * | items | Not mapped in Figma but can be used in code. The items prop is an array of breadcrumb items, where each item can have a label, an optional icon, and an optional href for navigation. |
 */

import React from 'react';
import { figma } from '@figma/code-connect';
import { Breadcrumbs } from './index';

figma.connect(
  Breadcrumbs,
  'https://www.figma.com/design/KRK4WtwAS1NDOnHg1E3wU4/UI-kit-v4?node-id=2041-149638&t=C26OyOVYCOBPPGHv-0',
  {
    imports: ["import { Breadcrumbs } from '@epo/epods-react-components/lib/Components/Breadcrumbs'"],
    props: {
      collapse: figma.boolean('hasCollapsedItems'),
    },
    example: ({ collapse }) => {
      const breadcrumbItems = [
        { label: 'Home', icon: 'home', href: '/' },
        { label: 'Category', href: '/category' },
        { label: 'Current page' },
      ];

      return <Breadcrumbs collapse={collapse} items={breadcrumbItems} />;
    },
  }
);
