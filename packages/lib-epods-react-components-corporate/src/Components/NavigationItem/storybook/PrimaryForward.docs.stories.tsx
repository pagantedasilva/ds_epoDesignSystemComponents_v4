import React from 'react';
import { NavigationItem } from '../index';
import { NavigationItemProps } from '../types';
import { argTypes } from './config/argTypes';
import { useStyletron } from '../../../Themes';
import { StyleObject } from 'styletron-standard';

export default {
  title: 'Navigation/NavigationItem',
  component: NavigationItem,
  argTypes: argTypes,
};

export const Primary = ({ ...args }: NavigationItemProps) => {
  const { isExpanded, icon, badge, hasChevron, isActive, children } = args;

  const [activeButtons, setActiveButtons] = React.useState({
    '1': false,
    '2': false,
    '3': false,
  });

  const [css]: any = useStyletron();

  const handleItemClick = (index: number) => () => {
    console.log('click', index);
    setActiveButtons({ ...activeButtons, [index]: !activeButtons[index] });
  };

  return (
    <div
      className={css({
        padding: 'var(--epods--space-inset-s)',
        backgroundColor: 'var(--epods--color-corporate-cool-grey-15)',
        width: 'fit-content',
      })}
    >
      <div
        className={css({
          width: isExpanded ? '400px' : '48px',
          transition: 'width 1s ease',
          display: 'flex',
          flexDirection: 'column',
          gap: 'var(--epods--space-inset-xs2)',
        } as StyleObject)}
      >
        <NavigationItem
          isExpanded={isExpanded}
          icon={icon}
          badge={badge}
          hasChevron={hasChevron}
          isActive={activeButtons[1]}
          handleClick={handleItemClick(1)}
        >
          {children}
        </NavigationItem>
        <NavigationItem
          isExpanded={isExpanded}
          icon={icon}
          badge={badge}
          hasChevron={hasChevron}
          isActive={activeButtons[2]}
          handleClick={handleItemClick(2)}
        >
          {children}
        </NavigationItem>
        <NavigationItem
          isExpanded={isExpanded}
          icon={icon}
          badge={badge}
          hasChevron={hasChevron}
          isActive={activeButtons[3]}
          handleClick={handleItemClick(3)}
        >
          {children}
        </NavigationItem>
      </div>
    </div>
  );
};
