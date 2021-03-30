import React from 'react';
import './styles.scss';
import { BaseProvider } from 'baseui';

import { ContextMenu, ContextMenuTrigger } from 'react-contextmenu';
import { Theme } from '../../Themes/themeProvider/ThemeProvider';
import { MIcon } from '../Icon';
import SubMenu from './src/SubMenu';
import MenuItem from './src/MenuItem';
import { useStyletron } from '../../Themes';

export const ContextMenuView = (props: any) => {
	return <ContextMenu {...props} />;
};

export const ContextMenuTriggerView = (props: any) => {
	return (
		<BaseProvider theme={Theme}>
			<ContextMenuTrigger {...props} />
		</BaseProvider>
	);
};
export const MenuItemView: typeof MenuItem = MenuItem;

export const SubMenuView: any = SubMenu;
