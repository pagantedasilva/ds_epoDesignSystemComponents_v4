import React from 'react';
import { StatefulMenu, NestedMenus } from 'baseui/menu';
import { StatefulPopover, PLACEMENT } from 'baseui/popover';
import { mergeOverrides } from "baseui";
import { IDummyProps } from "./types";
import { MIcon } from '../Icon';
import { Button } from '../Button';

import { overrides } from './overrides';
import { COLOR_OPTIONS } from "./styles";

export const View = (props: IDummyProps) => {
	const {
		items = [],
		onItemSelect,
		styleListContainer = {},
		overrides: clientOverrides,
		icon = "create",
		theme = "primary",
		disabled = false,
		multiselect,
		children,
		...rest
	} = props;

	const color = COLOR_OPTIONS[theme];

	return (
		<>
			<StatefulPopover
				focusLock
				placement={PLACEMENT.bottomLeft}
				content={({close}) => (
					<NestedMenus>
						<StatefulMenu
							items={items}
							onItemSelect={(item) => {
								if (!multiselect) {
									close();
								}
								if (onItemSelect) {
									onItemSelect(item);
								}
							}}
							// @ts-ignore
							overrides={mergeOverrides(overrides(props), clientOverrides)}
							{...rest} />
					</NestedMenus>
				)}
			>
				<Button
					theme={theme}
					disabled={disabled}
					size="large"
					className="mb-s"
					startEnhancer={() =>
						<>
							<MIcon icon={icon}
										 size="var(--epods--icon-size-small)"
										 color={color} />
							<MIcon icon="keyboard_arrow_down"
										 size="var(--epods--icon-size-small)"
										 color={color}/>
						</>
					}
				>
					{props.children}
				</Button>
			</StatefulPopover>
		</>
	);
};
