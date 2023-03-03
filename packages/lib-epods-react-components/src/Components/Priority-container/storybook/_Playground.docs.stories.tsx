import React from 'react';
import { PriorityContainer } from '..';
import { playgroundStyles } from '../../../Utilities/utils/Storybook/Customs';
import { Primary, ArgsTable, PRIMARY_STORY } from '@storybook/addon-docs/blocks';
import { ToggleDropdownButton } from '../Components/ToggleDropdownButton';
import { Link } from '../../Link';
import { Badge } from '../../Badge';
import { ButtonGroup } from '../../Button-group';
import { Button, TButton } from '../../Button';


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
            <ButtonGroup mode="radio" theme="tertiary" size="mini" className="mx-s">
                <TButton iconBefore="hdr_on" tooltip={{ content: "HDR on", placement: "bottom" }}></TButton>
                <TButton iconBefore="hdr_off" tooltip={{ content: "HDR off", placement: "bottom" }}></TButton>
                <TButton iconBefore="mode_edit" tooltip={{ content: "Edit", placement: "bottom" }}></TButton>
            </ButtonGroup>
		</PriorityContainer>
	);
};
