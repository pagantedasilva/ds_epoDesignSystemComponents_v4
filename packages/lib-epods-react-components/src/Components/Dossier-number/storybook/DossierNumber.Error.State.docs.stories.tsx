import React from 'react';

import { DossierNumber, DossierNumberProps } from '..';
import { Primary, ArgsTable, PRIMARY_STORY } from '@storybook/addon-docs/blocks';
import { argTypes } from './config/argTypes'
import { Decorator } from '../../../Utilities/Storybook/DocsDecorator';
import { examplesJson, infoDescription } from './config/DocsConfig'

export default {
	title: 'EPO/DossierNumber/Variants',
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

export const DossierNumberErrorState = ({ ...args }: DossierNumberProps) => {
	return <div className="p-m d-flex justify-content-center">
		<DossierNumber {...args}
			dossiers={['EP15168899', 'EP06804383', 'EP20177698', '133166451', 'EP16188638', '15168899']}
			errorMessage='There are no results for [EP123456789]. Please check your entry. There are no results for [EP123456789]. Please check your entry.There are no results for [EP123456789]. Please check your entry.'
		/>
	</div>
};
