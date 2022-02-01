import React from 'react';

import { Primary, ArgsTable, PRIMARY_STORY } from '@storybook/addon-docs/blocks';
import { playgroundStyles } from '../../../Utilities/utils/Storybook/Customs';
import { Spinner, SpinnerProps } from '..';
export default {
	title: 'Drupal/Information/Spinner',
	component: Spinner,
	argTypes: {
		size: { table: { category: 'Theming and size' }, options: ['small', 'medium', 'large'] },
		theme: { table: { category: 'Theming and size' }, options: ['default', 'error', 'success', 'warning'] },
		customSize: { table: { category: 'Theming and size' }, 
			type: 'text',
			name: (
				<>
					{'customSize'} <small style={{ color: '#666' }}>{'(e.g.: 25px)'}</small>
				</>
			), },
		customWidth: { table: { category: 'Theming and size' }, 
			type: 'text',
			name: (
				<>
					{'customWidth'} <small style={{ color: '#666' }}>{'(e.g.: 8px)'}</small>
				</>
			), },
		customTrackColor: { table: { category: 'Theming and size' }, 
			type: 'text',
			name: (
				<>
					{'customTrackColor'} <small style={{ color: '#666' }}>{'(e.g.: var(--epods--color-bg-inactive))'}</small>
				</>
			), },
		customActiveColor: { table: { category: 'Theming and size' }, 
			type: 'text',
			name: (
				<>
					{'customActiveColor'} <small style={{ color: '#666' }}>{'(e.g.: red)'}</small>
				</>
			), },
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

export const PlaygroundLite = ({ ...args }: SpinnerProps) => (
	<div className="p-m">
		<Spinner {...args} />
	</div>
);
