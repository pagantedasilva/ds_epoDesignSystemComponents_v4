import React from 'react';
import { StatefulMenu, NestedMenus } from 'baseui/menu';
import { mergeOverrides } from 'baseui';
import { IDummyProps, TItem } from './types';

import { overrides } from './overrides';

//TODO: create two components, NestedMenus and StatefulMenu, like baseUI
export const View = (props: IDummyProps) => {
	const { items = [], onItemSelect, styleListContainer, overrides: clientOverrides, hideFocusRing, ...rest } = props;

	return (
		<NestedMenus>
			<StatefulMenu
				items={items}
				onItemSelect={onItemSelect}
				// @ts-ignore
				overrides={mergeOverrides(overrides(props), clientOverrides)}
				{...rest}
			/>
		</NestedMenus>
	);
};
