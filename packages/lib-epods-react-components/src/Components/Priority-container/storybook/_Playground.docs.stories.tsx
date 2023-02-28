import React from 'react';
import { PriorityContainer } from '..';
import { playgroundStyles } from '../../../Utilities/utils/Storybook/Customs';
import { Primary, ArgsTable, PRIMARY_STORY } from '@storybook/addon-docs/blocks';
import { ToggleDropdownButton } from '../Components/ToggleDropdownButton';
import { Link } from '../../Link';
import { Badge } from '../../Badge';


import { Decorator } from '../../../Utilities/Storybook/DocsDecorator';
import { examplesJson, infoDescription } from './config/DocsConfig'

export default {
	title: 'Navigation/PriorityContainer/_Playground',
	component: PriorityContainer,
	argTypes: {},
	
	parameters: {
		...Decorator(Primary, ArgsTable, PRIMARY_STORY, examplesJson, infoDescription, {})
	},
};

export const _Playground = () => {
	return (
		<PriorityContainer
			minWidth="0"
			dropdown={({ dropdownItems }) => (
				<ToggleDropdownButton children={dropdownItems} />
			)}
		>
			<Link className="mx-s" href="www.epo.com" target="_blank">Short Link</Link>
			<Badge className="mx-s">Short Badge</Badge>
			<div className="mx-s">This is a verrrrryyyyy lllloonnnngggg div</div>
		</PriorityContainer>
	);
};
