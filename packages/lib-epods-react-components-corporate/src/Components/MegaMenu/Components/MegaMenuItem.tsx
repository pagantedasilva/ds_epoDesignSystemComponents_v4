import React, { ForwardedRef } from 'react';
import { useStyletron } from '@epo/epods-react-components/lib/Themes';
import { listItemStyling } from '../styles';
import { TMegaMenuItemProps } from '../types';
import MegaMenuItemLabel from './MegaMenuItemLabel';

const MegaMenuItem = React.forwardRef(
  (
    { id, className = '', label, reactNode, onClick, hasSubItems = false, link, isActive }: TMegaMenuItemProps,
    ref: ForwardedRef<HTMLLIElement>
  ) => {
    const [css] = useStyletron();
    const itemStyle = css(listItemStyling(isActive));

    return (
      <li ref={ref} key={id} data-id={id} className={`${itemStyle} rounded ${className}`}>
        {reactNode ? (
          reactNode
        ) : (
          <MegaMenuItemLabel label={label} hasSubItems={hasSubItems} link={link} onClick={onClick} />
        )}
      </li>
    );
  }
);

export default MegaMenuItem;
