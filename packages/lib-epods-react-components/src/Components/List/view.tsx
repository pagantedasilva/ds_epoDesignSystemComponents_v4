import React from 'react';
import { StatefulMenu, NestedMenus } from 'baseui/menu';
import { Theme } from '../../Themes/themeProvider/ThemeProvider';

import { IDummyProps, TItem } from "./types";
import { useStyletron } from "../../Themes";

import { MIcon } from '../Icon';
import { DocCheckbox as Checkbox } from "../Checkbox/storybook/CheckboxDoc";
import { borderColor, borderRadius, borderWidth } from "../../Utilities/utils/Theming";

const hasSubItems = (item: any) => Array.isArray(item.subList) && item.subList.length > 0

export const RenderBasicItemsList = (item: TItem) => {
	const [css] = useStyletron();

	return <div style={{ display: 'flex', justifyContent: 'space-between' }}>
		<div style={{ display: 'flex', alignItems: 'center' }}>
			<MIcon
				icon={item.icon}
				size="var(--epods--icon-size-small)"
				color="var(--epods--color-grey-900)"
				title={item.icon}
				className={css({ paddingRight: 'var(--epods--space-inset-s)' })} />
			{item.label}
		</div>
		{hasSubItems(item) && <MIcon
			icon="chevron_right"
			size="var(--epods--icon-size-small)"
			title="chevron_right" />}
	</div>
}

export const RenderCheckboxItemsList = (item) => {
	const [css] = useStyletron();

	return <div style={{ display: 'flex', justifyContent: 'space-between' }}>
		<Checkbox
			aria-label="List Checkbox label"
			name="test-name"
			checked={item.checked}
		>
			{item.label}
		</Checkbox>
	</div>
}

const RenderChildComponents = ({items: itemsParameter}:{items: any}) =>
	<StatefulMenu
		size="compact"
		items={itemsParameter}
		overrides={{
			List: {
				style: {
					width: '300px'
				}
			},
			Option: {
				props: {
					getChildMenu: (item: any) => {
						return item.sublist ? <RenderChildComponents items={item.sublist} /> : null;
					}
				}
			}
		}}
	/>

export const View = (props: IDummyProps) => {
	const {
		items = [],
		onItemSelect,
		styleListContainer = {},
		multiselect,
		...rest } = props;

	const [css] = useStyletron();

	return (
		<NestedMenus>
			<StatefulMenu
				items={items}
				onItemSelect={onItemSelect}
				overrides={{
					List: {
						style: {
							...styleListContainer
						}
					},
					Option: {
						style: {
							backgroundColor: 'red'
						},
						props: {
							getItemLabel: (item: any) => {
								return props.multiselect ?
									<RenderCheckboxItemsList {...item} /> :
									<RenderBasicItemsList {...item} />;
							},
							getChildMenu: (item: any) => {
								return item.sublist ? <RenderChildComponents items={item.sublist} /> : null;
							},
							overrides: {
								ListItem: {
										// style: ({$theme, $isHighlighted }:{$theme: typeof Theme, $isHighlighted: boolean}) => {
									style: (dada:any) => {
											const { list: { listItemHoverBorder, listItemDefaultBorder } } = dada.$theme;

											const { $theme, $isHighlighted, $isFocused, $disabled } = dada;
											console.log('theme - $isHighlighted', $isHighlighted);
											console.log('theme - $isFocused', $isFocused);
											console.log('------------------------------');

											const highLightClass = {
												backgroundColor: 'var(--epods--color-blue-50)',
											}

											const defaultClass = {
												backgroundColor: 'transparent',
											}

											return {
												...borderRadius('var(--epods--list-border-radius)'),
												...borderWidth('var(--epods--list-border-width)'),
												// color: $theme.list.listItemColor,
												marginLeft: '4px',
												marginRight: '4px',
												// backgroundColor: d ? 'var(--epods--color-blue-50)' : 'transparent',
												':hover': {
													border: $isFocused && $isHighlighted ? listItemHoverBorder : 'none',
													backgroundColor: 'transparent',
												}
										}
									}
								}
							}
						},
					}
				}}
				{...rest}
		/>
		</NestedMenus>
	);
};
