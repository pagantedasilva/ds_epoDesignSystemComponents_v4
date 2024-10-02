import React from 'react';

import { ArgsTable, PRIMARY_STORY, Primary } from '@storybook/addon-docs';
import { Steps } from '..';
import { useStyletron } from '../../../Themes';
import { Decorator } from '../../../Utilities/Storybook/DocsDecorator';
import { MIcon } from '../../Icon';
import { ISmartProps } from '../types';
import { argTypes } from './config/argTypes';

export default {
  title: 'Navigation/Steps',
  component: Steps,
  argTypes: {
    //defaultIcon: argTypes.defaultIcon,
    model: argTypes.model,
    readOnly: argTypes.readOnly,
    variant: argTypes.variant,
    placement: argTypes.placement,
    size: argTypes.size,
    model: { table: { disable: true } }
  },
  parameters: {
    ...Decorator(Primary, ArgsTable, PRIMARY_STORY, [], {}, {}),
  },
};

export const Icons = ({
  //defaultIcon,
  model = [],
  readOnly,
  variant = 'circle',
  placement,
  size = 'large',
  ...args
}: ISmartProps) => {
  console.clear();
  const [activeIndex, setActiveIndex] = React.useState(1);

  const itemRenderer = (item, itemIndex) => {
    return (
      <>
        <a
          className="p-menuitem-link"
          data-pc-section="action"
          onClick={() => {
            if (readOnly === false) {
              setActiveIndex(itemIndex);
            }
          }}
        >
          <span className="p-steps-number" data-pc-section="step">
            <MIcon icon={item.icon} size={size == 'large' ? '24px' : '18px'}></MIcon>
          </span>
          <span className="p-steps-title" data-pc-section="label">
            {item.label}
          </span>
        </a>
      </>
    );
  };

  const items = [
    {
      icon: 'home',
      label: 'Values that represent',
      template: (item) => itemRenderer(item, 0),
    },
    {
      icon: 'mode_edit',
      label: 'The horizontal and vertical offset',
      template: (item) => itemRenderer(item, 1),
    },
    {
      icon: 'apps',
      label: 'Of the element',
      template: (item) => itemRenderer(item, 2),
    },
  ];

  return (
    <div className="p-m my-0" style={{ width: '800px', height: '250px' }}>
      <Steps
        model={items}
        readOnly={readOnly}
        variant={variant}
        placement={placement}
        activeIndex={activeIndex}
        size={size}
      />
    </div>
  );
};
