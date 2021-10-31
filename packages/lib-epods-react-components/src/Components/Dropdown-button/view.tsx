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
		icon,
		disabled = false,
		multiselect,
		children,
		forceShape = 'default',
		className,
		popoverPlacement = PLACEMENT.bottomLeft,
		shape,
		nestedComponent,
	} = props;

	return (
		<>
			<StatefulPopover
				focusLock
				placement={popoverPlacement}
				content={({ close }) =>
					!props.nestedComponent ? (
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
					) : (
						nestedComponent
					)
				}
			>
				<Button
					disabled={disabled}
					className={'mb-s ' + className}
					iconBefore={icon}
					iconAfter="keyboard_arrow_down"
					shape={shape || forceShape}
				>
					{children || (icon && ' ')}
				</Button>
			</StatefulPopover>
		</>
	);
};
