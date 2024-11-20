import { Primary } from '@storybook/addon-docs';
import React, { useState } from 'react';
import { DrupalWrapper } from '..';
import { playgroundStyles } from '../../../Utilities/utils/Storybook/Customs';
import { IItems } from '../../Breadcrumbs/types';
import { Breadcrumbs } from '../../Breadcrumbs';
import { SideNavItem } from '../types';
import { Button } from '../../Button';

export default {
  title: 'Seed/DrupalWrapper',
  component: DrupalWrapper,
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

export const Example = () => {
  const ANALYTICS_SIDE_NAV: SideNavItem[] = [
    {
      id: '1_ADOPTION_LEVEL',
      children: 'Adoption level',
      onClick: () => (location.href = 'https://google.com'),
      items: [
        {
          id: '1.1_TEST',
          children: 'This is a test',
          onClick: () => (location.href = 'https://google.com'),
        },
      ],
    },
    {
      id: '2_LIBRARY_IN_APPS',
      children: 'Library in Apps',
      onClick: () => (location.href = 'https://google.com'),
    },
    {
      id: '3_UI_KIT',
      children: 'UI kit',
      onClick: () => (location.href = 'https://google.com'),
      items: [
        {
          id: '2.1_TEST',
          children: 'This is a test',
          onClick: () => (location.href = 'https://google.com'),
        },
        {
          id: '2.2_TEST',
          children: 'This is a test',
          onClick: () => (location.href = 'https://google.com'),
        },
      ],
    },
    {
      id: '4_WEBSITE',
      children: 'Webiste',
      onClick: () => (location.href = 'https://google.com'),
    },
  ];

  const [activeId, setActiveId] = useState<string>('2_LIBRARY_IN_APPS');

  const values: IItems[] = [{ home: true }, { label: 'Services' }, { label: 'Platforms' }, { label: 'Technologies' }];
  const handleClick = () => {
    setActiveId(activeId === '2_LIBRARY_IN_APPS' ? '2.2_TEST' : '2_LIBRARY_IN_APPS');
  };

  const handleInnerChange = () => {
    setActiveId(activeId === '2.1_TEST' ? '2.2_TEST' : '2.1_TEST');
  };
  const showInnerNav = activeId === '2.2_TEST' || activeId === '2.1_TEST';
  return (
    <DrupalWrapper active="analytics" sideNavigation={{ navigationItems: ANALYTICS_SIDE_NAV, activeItemId: activeId }}>
      <style>
        {`body {
					padding: 0 !important
				}`}
      </style>
      <Breadcrumbs className="pt-m p-bm" items={values} />
      <Button onClick={handleClick}>Change active</Button>
      {showInnerNav && (
        <Button className="pl-s" onClick={handleInnerChange}>
          Change inner nav
        </Button>
      )}
      <p>Children</p>
    </DrupalWrapper>
  );
};
