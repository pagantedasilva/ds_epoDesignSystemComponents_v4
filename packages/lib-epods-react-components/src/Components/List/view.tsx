import React from 'react';
import { StatefulMenu, NestedMenus } from 'baseui/menu';
import { mergeOverrides } from 'baseui';
import { IDummyProps, TItem } from "./types";
import { Button } from '../Button';
import { MIcon } from '../Icon';
import { Badge } from '../Badge';

import { overrides } from './overrides';

export const View = (props: IDummyProps) => {
	const {
		items = [],
		onItemSelect,
		styleListContainer = {},
		overrides: clientOverrides,
		...rest
	} = props;

	return (
		<>
			<div>
				<MIcon icon="keyboard_arrow_down" size="20" />
				<MIcon icon="create" size="20" />
				<Badge>23</Badge>
			</div>
			<NestedMenus>
				<StatefulMenu
					items={items}
					onItemSelect={onItemSelect}
					// @ts-ignore
					overrides={mergeOverrides(overrides(props), clientOverrides)}
					{...rest} />
			</NestedMenus>
		</>
	);
};
