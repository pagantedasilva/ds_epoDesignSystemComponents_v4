import React from 'react';
import { useStyletron } from '@epo/epods-react-components/lib/Themes';
import { listItemStyling } from '../styles';
import { TMegaMenuItemProps } from '../types';
import MegaMenuItemLabel from './MegaMenuItemLabel';

const MegaMenuItem = React.forwardRef<HTMLAnchorElement | HTMLButtonElement, TMegaMenuItemProps>(
  (
    { id, className = '', label, reactNode, onClick, onKeyDown, tabIndex, hasSubItems = false, link, isActive },
    ref
  ) => {
    const [css] = useStyletron();
    const itemStyle = css(listItemStyling(isActive));

    return (
      <li data-id={id} className={`${itemStyle} rounded ${className}`}>
        {reactNode ? (
          reactNode
        ) : (
          <MegaMenuItemLabel
            ref={ref}
            label={label}
            hasSubItems={hasSubItems}
            link={link}
            onClick={onClick}
            onKeyDown={onKeyDown}
            tabIndex={tabIndex}
          />
        )}
      </li>
    );
  }
);

export default MegaMenuItem;
