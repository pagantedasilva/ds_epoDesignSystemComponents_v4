import React from 'react';
import { StatefulPopover, PLACEMENT } from 'baseui/popover';
import { IDummyProps } from './types';
import { Button } from '../Button';
import { overrides as customOverrides } from './overrides';
import { List } from '../List';
import { useStyletron } from 'baseui';

export const View = (props: IDummyProps) => {
	const {
		items = [],
		onItemSelect,
		styleListContainer = {
			width: '300px',
		},
		icon,
		disabled = false,
		multiselect,
		children,
		forceShape = 'default',
		className,
		overrides,
		popoverPlacement = PLACEMENT.bottomLeft,
		shape,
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
						overrides={customOverrides(props, close)} // TODO: Check fail builds
					/>
				)}
			>
				<Button
					{...rest}
					disabled={disabled}
					className={'mb-s ' + className + ' ' + css({ marginLeft: '0.1rem' })}
					iconAfter="keyboard_arrow_down"
					{..._icon}
					/* {...rest}
					{..._forceShape}   */
					shape={shape || forceShape}
				>
					{props.children || (icon && ' ')}
				</Button>
			</StatefulPopover>
		</>
	);
};
