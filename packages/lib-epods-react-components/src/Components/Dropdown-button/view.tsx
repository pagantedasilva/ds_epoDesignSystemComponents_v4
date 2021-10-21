import React from 'react';
import { StatefulPopover, PLACEMENT } from 'baseui/popover';
// import { mergeOverrides } from 'baseui'; // See TODO bellow
import { IDummyProps } from './types';
import { MIcon, NoIcon } from '../Icon';
import { Button } from '../Button';

import { overrides } from './overrides';
import { COLOR_OPTIONS } from './styles';
import { List } from '../List';
import { useStyletron } from 'baseui';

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
		shape,
		popoverPlacement = PLACEMENT.bottomLeft,
		...rest
	} = props;

	const _forceShape = forceShape ? { shape: forceShape } : {};
	const _icon = icon ? { iconBefore: icon } : {};
	const [css] = useStyletron();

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
						//overrides={mergeOverrides(overrides(props, close), clientOverrides)}
						overrides={overrides(props, close)} // TODO: Check fail builds
					/>
				)}
			>
				<Button
					disabled={disabled}
					className={'mb-s ' + className + ' ' + css({ marginLeft: '0.1rem' })}
					iconAfter="keyboard_arrow_down"
					{..._icon}
					{...rest}
					{..._forceShape}
				>
					{props.children || (icon && ' ')}
				</Button>
			</StatefulPopover>
		</>
	);
};
