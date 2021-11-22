import React from 'react';
import './styles.scss';

import { ContextMenu, ContextMenuTrigger, SubMenu, MenuItem } from 'react-contextmenu';
import { Theme } from '../../Themes/themeProvider/ThemeProvider';
import { MIcon } from '../Icon';
import { MenuItemProps } from './types';

export const ContextMenuView = (props: any) => {
	return <ContextMenu {...props} />;
};

export const ContextMenuTriggerView = (props: any) => {
	return <ContextMenuTrigger {...props} />;
};

export const MenuItemView = (props: MenuItemProps) => {
	const { children, ...rest } = props;

	return (
		<MenuItem {...rest}>
			<div className="menu-item-text">{children}</div>
		</MenuItem>
	);
};

export const SubMenuView: typeof SubMenu = SubMenu;

export const LabelView = (props: any) => {
	const { children, icon } = props;
	return (
		<div style={{ display: 'flex' }}>
			<div style={{ flexShrink: 0, marginRight: 'var(--epods--space-inset-s)' }}>
				<MIcon icon={icon} />
			</div>
			<div
				style={{
					flex: '1 1 auto',
					whiteSpace: 'nowrap',
					overflow: 'hidden',
					textOverflow: 'ellipsis',
					paddingRight: '1.6rem',
				}}
			>
				{children}
			</div>
		</div>
	);
};
