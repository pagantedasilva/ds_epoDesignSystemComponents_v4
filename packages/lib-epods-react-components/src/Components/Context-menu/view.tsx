import React from 'react';
import { ContextMenu, ContextMenuTrigger, SubMenu, MenuItem } from 'react-contextmenu';
import { List } from '../List';
import { MIcon } from '../Icon';
import { MenuItemProps } from './types';

export const ContextMenuView = (props: any) => {
	return <ContextMenu {...props} />;
};

export const ContextMenuListView = (props: any) => {
	const { children, items } = props;
	return (
		<ContextMenu {...props}>
			{items && <List {...props} />}
			{children}
		</ContextMenu>
	);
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
	const { children, icon, submenu } = props;
	return (
		<div style={{ display: 'flex' }}>
			<div
				style={{
					flexShrink: 0,
					marginRight: 'var(--epods--space-inset-s)',
					display: 'flex',
					alignItems: 'center',
				}}
			>
				<MIcon icon={icon} />
			</div>
			<div
				style={{
					flex: '1 1 auto',
					whiteSpace: 'nowrap',
					overflow: 'hidden',
					textOverflow: 'ellipsis',
				}}
			>
				{children}
			</div>
			{submenu && (
				<div
					style={{
						flexShrink: 0,
						marginLeft: 'var(--epods--space-inset-s)',
						display: 'flex',
						alignItems: 'center',
					}}
				>
					<MIcon icon="navigate_next" />
				</div>
			)}
		</div>
	);
};

export const SplitSubMenuView = (props: any) => {
	const { attributes, data, disabled, preventClose, onClick, title, children } = props;
	return (
		<div className="react-contextmenu-splitmenu">
			<MenuItemView
				attributes={attributes}
				disabled={disabled}
				preventClose={preventClose}
				data={data}
				onClick={onClick}
			>
				{title}
			</MenuItemView>
			<SubMenuView title={<MIcon icon="navigate_next" />}>{children}</SubMenuView>
		</div>
	);
};
