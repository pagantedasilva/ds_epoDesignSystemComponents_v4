import React from 'react';
import { StatefulMenu, NestedMenus } from 'baseui/menu';
import { StatefulPopover, PLACEMENT } from 'baseui/popover';
import { mergeOverrides } from 'baseui';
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

	{/* <NestedMenus>
						<StatefulMenu
							items={items}
							onItemSelect={item => {
								if (!multiselect) {
									close();
								}
								if (onItemSelect) {
									onItemSelect(item);
								}
							}}
							// @ts-ignore
							overrides={mergeOverrides(overrides(props, close), clientOverrides)}
							{...rest}
						/>
					</NestedMenus> */}

	{/*
				<List
						items={items}
						onItemSelect={(item: any) => {
							if (!multiselect) {
								close();
							}
							if (onItemSelect) {
								onItemSelect(item);
							}
						}}
							overrides={mergeOverrides(overrides(props, close), clientOverrides)}
							 />
				*/}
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
						overrides={overrides(props, close)} // TODO: CHeck fail builds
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
				>
					{props.children}
				</Button>
			</StatefulPopover>
		</>
	);
};
