import React from 'react';
import {
	ContextMenuTriggerView,
	ContextMenuView,
	ContextMenuListView,
	MenuItemView,
	LabelView,
	SubMenuView,
	SplitSubMenuView,
} from './view';

import { Client as Styletron } from 'styletron-engine-atomic';
import { Provider as StyletronProvider } from 'styletron-react';
import { Theme, BaseProvider } from '../../Themes';

export const ContextMenu = (props: any) => {
	const { ...rest } = props;
	return <ContextMenuView {...rest} />;
};

export const ContextMenuList = (props: any) => {
	const { ...rest } = props;
	return <ContextMenuListView {...rest} />;
};

export const ContextMenuTrigger = (props: any) => {
	const { ...rest } = props;
	return <ContextMenuTriggerView {...rest} />;
};

export const MenuItem: any = MenuItemView;
export const SubMenu: any = SubMenuView;
export const Label: any = LabelView;
export const SplitSubMenu: any = SplitSubMenuView;

export const TestContextMenu = (props: any) => {
	const engine = new Styletron({ prefix: 'root-' });

	return (
		<StyletronProvider value={engine}>
			<BaseProvider theme={Theme}>
				<ContextMenu {...props} />
			</BaseProvider>
		</StyletronProvider>
	);
};
