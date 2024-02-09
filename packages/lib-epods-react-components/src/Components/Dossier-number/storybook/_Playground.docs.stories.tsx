import React from 'react';

import { DossierNumber, DossierNumberProps } from '..';
import { Primary, ArgsTable, PRIMARY_STORY } from '@storybook/addon-docs/blocks';
import { argTypes } from './config/argTypes'
import { Decorator } from '../../../Utilities/Storybook/DocsDecorator';
import { examplesJson, infoDescription } from './config/DocsConfig'
import { StatefulPopover } from '../../Popover';
import { MIcon } from '../../Icon';
import { List } from '../../List';
import { useStyletron } from '../../../Themes';
import { TContextMenuItems } from '../types';
import { PLACEMENT } from 'baseui/popover';
import { Button } from '../../Button';
import { MoreVert } from '../../../Icons/MoreVert';

export default {
	title: 'EPO/DossierNumber',
	component: DossierNumber,
	argTypes: argTypes,
	args: {
		story: "prod"
	},
	parameters: {
		...Decorator(Primary, ArgsTable, PRIMARY_STORY, examplesJson, infoDescription, argTypes),
		design: {
			type: "figma",
			url: "https://www.figma.com/file/Nk3Qxy3Gwx0p167KLAL6gd/3.0.1-Button?node-id=558-39021&t=eeCcsiZ8NaY193P8-0" // <-- paste here!
		  }
	},
};

const ListItemStyle = ({ $isHighlighted, $disabled }: { $isHighlighted: boolean; $disabled: boolean }) => {
	return {
		color: $disabled ? 'var(--epods--color-grey-600)' : 'var(--epods--color-grey-950)',
		marginLeft: '4px',
		marginRight: '4px',
		backgroundColor: $isHighlighted && !$disabled ? 'var(--epods--color-blue-50)' : 'none',
		borderRadius: $disabled ? 0 : 'var(--epods--border-radius)',
		border: 'var(--epods--border-width) solid transparent',
		borderBottom: $disabled
			? 'var(--epods--border-width) solid var(--epods--color-grey-600)'
			: 'var(--epods--border-width) solid var(--epods--color-grey-0)',
		':hover': {
			border: $disabled
				? 'var(--epods--border-width) solid transparent'
				: '1px solid var(--epods--color-grey-950)',
			backgroundColor: 'transparent',
		},
	};
};

const SampleMenu = props => {
	const [css] = useStyletron();

	return (
		<List
			styleListContainer={{
				width: '248px',
				boxShadow: '0 0 0 transparent',
			}}
			onItemSelect={item => {
				props.onItemSelect(item);
				props.close();
			}}
			items={props.items}
			overrides={{
				List: {
					style: {
						width: '248px',
					},
				},
				Option: {
					props: {
						getItemLabel: (item: any) => {
							const flexJustifyItems = item.iconAfter ? ' justify-content-between' : '';

							return (
								<div
									className={`d-flex align-items-center ${flexJustifyItems} ${css({
										color: 'var(--epods--color-text-primary)',
									})}`}
								>
									{item.iconBefore && (
										<MIcon
											icon={item.iconBefore}
											size="var(--epods--icon-size-small)"
											color="var(--epods--color-text-primary)"
											title={item.icon}
											className={css({ paddingRight: 'var(--epods--space-inset-s)' })}
										/>
									)}
									{item.label}
									{item.iconAfter && (
										<MIcon
											icon={item.iconAfter}
											size="var(--epods--icon-size-small)"
											color="var(--epods--color-text-primary)"
											title={item.icon}
											className={css({ paddingRight: 'var(--epods--space-inset-s)' })}
										/>
									)}
								</div>
							);
						},
						overrides: {
							ListItem: {
								style: ListItemStyle,
							},
						},
					},
				},
			}}
		/>
	);
};

export const PlaygroundLite = ({ ...args }: DossierNumberProps) => {
	const menuItems = [
		{ label: 'Open in new tab', iconBefore: 'open_in_new' },
		{ label: 'Open in:', iconBefore: 'apps', disabled: true },
		{ label: 'Ansera', href: '//www.example.com/ansera' },
		{ label: 'DFR', iconAfter: 'launch', href: '//www.example.com/dfr' },
	];

	return <div className=" p-m">
		<DossierNumber {...args} 
			dossiers={['EP15168899', 'EP06804383','EP20177698','133166451','EP16188638','15168899']}
			size="compact"
			headerList="Recent dossiers"
			enableContextMenu
			contextMenuItems={menuItems}
		/>
	</div>
};
