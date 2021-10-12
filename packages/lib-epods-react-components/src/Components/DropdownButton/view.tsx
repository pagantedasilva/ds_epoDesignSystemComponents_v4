import React from 'react';
import { StatefulPopover, PLACEMENT } from 'baseui/popover';
// import { mergeOverrides } from 'baseui'; // See TODO bellow
import { IDummyProps } from './types';
import { MIcon, NoIcon } from '../Icon';
import { Button } from '../Button';

import { overrides } from './overrides';
import { COLOR_OPTIONS } from './styles';
import { List } from '../List';

export const View = (props: IDummyProps) => {
	const {
		items = [],
		onItemSelect,
		styleListContainer = {},
		overrides: clientOverrides,
		icon,
		disabled = false,
		multiselect,
		children,
		position,
		popoverPlacement = PLACEMENT.bottomLeft,
		...rest
	} = props;

	const color = COLOR_OPTIONS[rest.theme || 'primary'];

	const forceShape = position ? { shape: position } : {};

	let enhancer: { [key: string]: string | React.ReactNode } = { iconBefore: icon };
	if (icon === false) {
		enhancer = { startEnhancer: <NoIcon /> };
	}

	return (
		<>
			<StatefulPopover
				focusLock
				placement={popoverPlacement}
				content={({ close }) => (
					<List
						multiselect={multiselect}
						items={items}
						onItemSelect={(item: any) => {
							if (!multiselect) {
								close();
							}
							if (onItemSelect) {
								onItemSelect(item);
							}
						}}
						//overrides={mergeOverrides(overrides(props, close), clientOverrides)}
						overrides={overrides(props, close)} // TODO: Check fail builds
					/>
				)}
			>
				<Button
					disabled={disabled}
					className="mb-s"
					//iconBefore={icon}
					{...enhancer}
					iconAfter="keyboard_arrow_down"
					{...rest}
					{...forceShape}
				>
					{props.children || (icon && ' ')}
				</Button>
			</StatefulPopover>
		</>
	);
};
