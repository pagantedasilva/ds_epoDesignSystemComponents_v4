import React from 'react';

import { DossierNumber, DossierNumberProps } from '..';
import { Primary, ArgsTable, PRIMARY_STORY } from '@storybook/addon-docs/blocks';
import { argTypes } from './config/argTypes'
import { Decorator } from '../../../Utilities/Storybook/DocsDecorator';
import { examplesJson, infoDescription } from './config/DocsConfig'
import { MIcon } from '../../Icon';
import { List } from '../../List';
import { useStyletron } from '../../../Themes';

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

export const PlaygroundLite = ({ ...args }: DossierNumberProps) => {
	const menuItems = [
		{ label: 'Open in new tab', iconBefore: 'open_in_new', onItemSelect: () => console.log('open in new selected') },
		{ label: 'Open in:', iconBefore: 'apps', disabled: true },
		{ label: 'Ansera', href: '//www.example.com/ansera' },
		{ label: 'DFR', iconAfter: 'launch', href: '//www.example.com/dfr', onItemSelect: () => console.log('DFR selected') },
	];

	return <div className="p-m">
		<DossierNumber {...args} 
			dossiers={['EP15168899', 'EP06804383','EP20177698','133166451','EP16188638','15168899']}
			size="compact"
			headerList="Recent dossiers"
			enableContextMenu
			contextMenuItems={menuItems}
			errorMessage='There are no results for [EP123456789]. Please check your entry. '
		/>
	</div>
};
