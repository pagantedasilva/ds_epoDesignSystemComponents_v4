/** @jsx jsx */
/** @jsxFrag React.Fragment */
import { css, jsx } from '@emotion/react';
import React, { ReactNode, useEffect, useRef, useState, useCallback } from 'react';
// import { SubMenu, MenuItem } from 'react-contextmenu';
// import { ContextMenuLabel } from '@epo/web-common';
import { EventItem, EventsMap } from '../SessionEvents.types';

// import SearchIcon from '../../../../../../components/SearchIcon';
import InnerSubMenu from './InnerSubMenu';

const customIconStyle = {
  fontSize: 'var(--epods--font-size-p)',
  marginRight: 'var(--epods--space-inset-s)',
  verticalAlign: 'middle',
};

const dsCustomIconStyle = {
  marginRight: 'var(--epods--space-inset-s)',
  fontSize: 'var(--epods--font-size-p)',
};

const menuItemStyle = {
  padding: 0,
  cursor: 'default',
};

interface PositionedMenuItemProps {
  item: EventItem;
  content?: unknown;
  label?: ReactNode;
  alignRight: boolean;
  searchType?: string;
  'data-testid': string;
}

const PositionedMenuItem = (props: PositionedMenuItemProps) => {
  const { item, label, searchType, 'data-testid': testId } = props;
  const {
    item: { type, content },
  } = props;
  const parsedContent = JSON.parse(content);
  const hasSubMenu = !!parsedContent?.markers?.data;
  const itemTestId = `${testId}-positioned-menu-item`;

  const menuRef = useRef<HTMLDivElement>(null);

  const [left, setLeft] = useState(0);
  const [top, setTop] = useState(0);

  const updatePosition = useCallback(() => {
    // if (menuRef?.current?.menu && menuRef?.current?.subMenu) {
    //   const menuRect: ClientRect = menuRef.current.menu.getBoundingClientRect();
    //   const subMenuRect: ClientRect = menuRef.current.subMenu.getBoundingClientRect();
    //   const newX = menuRect.left + menuRect.width;
    //   const newY = menuRect.top;
    //   let newLeft = newX;
    //   if (newLeft + subMenuRect.width > window.innerWidth) {
    //     newLeft -= menuRect.width + subMenuRect.width;
    //   }
    //   if (newLeft !== left || newY !== top) {
    //     setLeft(newLeft);
    //     setTop(newY);
    //   }
    // }
  }, [item]);

  useEffect(() => {
    updatePosition();
  }, [item]);

  // const itemLabel = (
  //   <ContextMenuLabel>
  //     <SearchIcon
  //       type={EventsMap[item.type]}
  //       searchType={searchType}
  //       customStyle={customIconStyle}
  //       dsCustomStyle={dsCustomIconStyle}
  //     />
  //     {label}
  //   </ContextMenuLabel>
  // );

  // if (!hasSubMenu) {
  //   return (
  //     <MenuItem preventClose attributes={{ 'data-testid': itemTestId, style: menuItemStyle }}>
  //       {itemLabel}
  //     </MenuItem>
  //   );
  // }

  return (
    <></>
    // <SubMenu
    //   title={itemLabel}
    //   css={css`
    //     left: ${left}px !important;
    //     top: ${top}px !important;
    //     color: var(--epods--color-grey-600);
    //   `}
    //   ref={menuRef}
    //   onMouseMove={updatePosition}
    //   attributes={{ 'data-testid': itemTestId }}
    //   className={`${testId}-positioned-inner-submenu`}
    // >
    //   <InnerSubMenu type={type} content={parsedContent} />
    // </SubMenu>
  );
};

export default PositionedMenuItem;
