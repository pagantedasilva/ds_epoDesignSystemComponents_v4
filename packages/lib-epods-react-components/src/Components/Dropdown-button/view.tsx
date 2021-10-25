import React from 'react';
import { StatefulPopover, PLACEMENT } from 'baseui/popover';
import { IDummyProps } from './types';
import { Button } from '../Button';
import { overrides } from './overrides';
import { List } from '../List';

export const View = (props: IDummyProps) => {
	const {
		items = [],
		onItemSelect,
		styleListContainer = {
			width: '300px',
		},
		overrides: clientOverrides,
		icon,
		disabled = false,
		multiselect,
		children,
		forceShape,
		className,
		popoverPlacement = PLACEMENT.bottomLeft,
		...rest
	} = props;

	const _forceShape = forceShape ? { shape: forceShape } : {};

	return (
		<>
			<StatefulPopover
				focusLock
				placement={popoverPlacement}
				content={({ close }) => (
					<List
						multiselect={multiselect}
						items={items}
						styleListContainer={styleListContainer}
						onItemSelect={(item: any) => {
							if (!multiselect) {
								close();
							}
							if (onItemSelect) {
								onItemSelect(item);
							}
						}}
						overrides={overrides(props, close)} // TODO: Check fail builds
					/>
				)}
			>
				<Button
					disabled={disabled}
					className={'mb-s ' + className}
					iconBefore={icon}
					iconAfter="keyboard_arrow_down"
					{...rest}
					{..._forceShape}
				>
					{props.children || (icon && ' ')}
				</Button>
			</StatefulPopover>
		</>
	);
};
