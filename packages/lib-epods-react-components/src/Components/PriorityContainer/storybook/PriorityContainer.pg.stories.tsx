import React from 'react';
import { PriorityContainer } from '..';
import { useStyletron } from '../../../Themes';
import { playgroundStyles } from '../../../Utilities/utils/Storybook/Customs';
import { Primary, ArgsTable, PRIMARY_STORY } from '@storybook/addon-docs/blocks';

export default {
	title: 'Drupal/Navigation/PriorityContainer',
	component: PriorityContainer,
	argTypes: {
		defaultIsOpen: { table: { category: 'Theme and layout' }, defaultValue: true },
		pinMode: { table: { category: 'Theme and layout' }, defaultValue: false },
		closeable: { table: { category: 'Theme and layout' }, defaultValue: false },
		headerStyle: { table: { disable: true } },
		bodyStyle: { table: { disable: true } },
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

export const PlaygroundLite = ({ defaultIsOpen = false, ...args }: any) => {
	const [css] = useStyletron();

	return (
		<>

		</>
	);
};
