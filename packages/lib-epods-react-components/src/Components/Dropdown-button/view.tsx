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
		forceShape,
		className,
		overrides,
		popoverPlacement = PLACEMENT.bottomLeft,
		shape,
		size,
		...rest
	} = props;

	const _forceShape: { shape?: string } = forceShape ? { shape: forceShape } : {};
	const _icon: { iconBefore?: string } = icon ? { iconBefore: icon } : {};
	const [css] = useStyletron();

	return (
		<>
			<StatefulPopover
				focusLock
				placement={popoverPlacement}
				content={({ close }) => (
					<List
						size={props.size}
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
					disabled={disabled}
					className={'mb-s ' + className}
					iconAfter="keyboard_arrow_down"
					{..._icon}
					{...rest}
					size={size}
					shape={forceShape || shape}
				>
					{props.children || (icon && ' ')}
				</Button>
			</StatefulPopover>
		</>
	);
};
