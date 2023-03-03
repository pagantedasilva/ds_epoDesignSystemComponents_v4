import React from 'react';
import { PriorityContainer } from '..';
import { playgroundStyles } from '../../../Utilities/utils/Storybook/Customs';
import { Primary, ArgsTable, PRIMARY_STORY } from '@storybook/addon-docs/blocks';
import { ToggleDropdownButton } from '../Components/ToggleDropdownButton';
import { Link } from '../../Link';
import { Badge } from '../../Badge';

export default {
	title: 'Drupal/Navigation/Pattern/PriorityContainer',
	component: PriorityContainer,
	argTypes: {},
	parameters: {
		docs: {
			page: () => (
				<div className="docstable">
					<style>{playgroundStyles}</style>
					<Primary />
					<ArgsTable story={PRIMARY_STORY} />
				</div>
			),
		},
	},
};

export const PlaygroundLite = () => {
	return (
        <div className="resizable border border-dashed rounded p-m" style={{maxWidth: '800px', minHeight: '250px'}}>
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
        </div>
	);
};
