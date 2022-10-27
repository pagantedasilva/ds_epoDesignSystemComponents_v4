import React from 'react';
import { RoleIndicator } from '../../Role-indicator';
import { playgroundStyles } from '../../../Utilities/utils/Storybook/Customs';
import { Primary, ArgsTable, PRIMARY_STORY } from '@storybook/addon-docs/blocks';
import { argTypes } from './config/argTypes'
import { useStyletron } from 'styletron-react';

export default {
	title: 'EPO/PreviousActions',
	component: RoleIndicator,
	argTypes: argTypes,
	args: {
		story: "prod"
	},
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

export const PlaygroundLite = ({ ...args }: any) => {
	const [css] = useStyletron()
	return (
		<>

		</>
	);
};



