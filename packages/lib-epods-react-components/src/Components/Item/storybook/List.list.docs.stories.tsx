import { PlaceholderComponent, playgroundStyles } from '../../../Utilities/utils/Storybook/Customs';
import { Primary, Stories } from '@storybook/addon-docs/blocks';
import React, { MouseEvent, useState } from 'react';
import { BasicItem, ButtonLists, SplitItem, SubListItem } from '../';
import { Button } from '../../Button';
import { focusRingInset } from '../../../Themes/base/focusRing';
import { ButtonGroup } from '../../Button-group';
export default {
	title: 'Experimental/ListItem/List',
	component: BasicItem,
	argTypes: {},
	parameters: {
		docs: {
			source: {
				type: 'code',
				code: ``
			},
			page: () => (
				<div className="docstable">
					<style>{playgroundStyles}</style>
					<Primary />
				</div>
			),
		},
	},
};

export const List = () => {

	const items = [
		{ id: "1", label: 'Item One', icon: 'mode_edit', selected: true },
		{ id: "2", label: 'Item Two', icon: 'search', disabled: true },
		{ id: "3", label: 'Item Three', icon: false },
		{
			id: "4", label: 'Item Four', icon: false, actions: <div className="ml-s mr-xs pl-s border-left border-light">
				<ButtonGroup size="mini" theme="tertiary" >
					<Button overrides={{
						BaseButton: {
							style: {
								':focus': focusRingInset
							}
						}
					}}>
						A
					</Button>
					<Button overrides={{
						BaseButton: {
							style: {
								':focus': focusRingInset
							}
						}
					}}>
						B
					</Button>
				</ButtonGroup>
			</div>
		},
	]
	return (
		<div style={{ height: '450px' }}>
			<ButtonLists items={items} />
		</div>
	);
}
