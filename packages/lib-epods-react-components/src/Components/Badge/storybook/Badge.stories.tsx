import React from 'react';

import { Badge, BadgeProps } from '../';

import { getStorybookBaseTableConfig } from '../../../Utilities/types/SharedProps';
import { Button } from '../../Button';
import { useStyletron } from '../../../Themes';
import { TBadgeColors } from '../types';

export default {
  title: 'Information/Badge',
  component: Badge,
  argTypes: {
    theme: { table: { category: 'Theme and layout' } },
    size: {
      table: { category: 'Theme and layout' },
      type: 'radio',
      options: ['default', 'compact'],
    },
    children: { table: { category: 'Content' } },

    ...getStorybookBaseTableConfig,
  },
};
export const Info = ({ children = 50, size = 'default', ...args }: BadgeProps) => {
  return (
    <>
      <Badge size={size} {...args}>
        {children}
      </Badge>
    </>
  );
};
export const Themes = ({
  children = (
    <>
      <b>Badge -</b>&nbsp;<span style={{ fontFamily: 'var(--epods--font-base)' }}>123</span>
    </>
  ),
  size,
  ...args
}: BadgeProps) => {
  const themes: (keyof typeof TBadgeColors)[] = [
    'green',
    'red',
    'blue',
    'grey',
    'default',
    'lightindigo',
    'lightpurple',
    'lightblue',
    'lightneutral',
    'lightamber',
    'outline',
  ];
  return (
    <>
      <div className="d-flex flex-wrap">
        {themes.map((theme) => (
          <div key={theme}>
            <p className="mt-s mb-s">{theme}</p>
            <Badge className="mr-l mb-m" size={size} theme={theme} disabled={false} {...args}>
              {children}
            </Badge>
          </div>
        ))}
      </div>
    </>
  );
};

export const Placement = ({ children = 50, ...args }: BadgeProps) => {
  const [css] = useStyletron();
  return (
    <>
      <Button iconBefore="search">
        <Badge theme="green" className={`position-absolute ${css({ right: '-25%', top: '-25%' })}`}>
          1
        </Badge>
      </Button>
    </>
  );
};
