import React from 'react';
import { StatefulPopover, PLACEMENT } from 'baseui/popover';
// import { mergeOverrides } from 'baseui'; // See TODO bellow
import { IDummyProps } from './types';
import { MIcon } from '../Icon';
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
		theme = 'primary',
		disabled = false,
		multiselect,
		children,
		popoverPlacement = PLACEMENT.bottomLeft,
		...rest
	} = props;

	const color = COLOR_OPTIONS[theme];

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
					theme={theme}
					disabled={disabled}
					className="mb-s"
					startEnhancer={() => (
						<>
							<MIcon icon={icon} size="var(--epods--icon-size-small)" color={color} />
							<MIcon icon="keyboard_arrow_down" size="var(--epods--icon-size-small)" color={color} />
						</>
					)}
					{...rest}
				>
					{props.children}
				</Button>
			</StatefulPopover>
		</>
	);
};
