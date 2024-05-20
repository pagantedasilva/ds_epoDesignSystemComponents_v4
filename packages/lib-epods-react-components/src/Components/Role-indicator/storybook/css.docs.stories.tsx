import { ArgsTable, PRIMARY_STORY, Primary } from '@storybook/addon-docs';
import React from 'react';
import { useStyletron } from 'styletron-react';
import { RoleIndicator } from '..';
import { playgroundStyles } from '../../../Utilities/utils/Storybook/Customs';
import { Button } from '../../Button';
import { argTypes } from './config/argTypes';

export default {
	title: 'EPO/RoleIndicator/CSS Truncation',
	component: RoleIndicator,
	argTypes: {
		name: {
			table: { category: 'Theme and Layout' },
			control: { type: 'text' },
			defaultValue: 'Really long username'
		},
		code: {
			table: { category: 'Theme and Layout' },
			control: { type: 'text' },
			defaultValue: 'Exa',
		},		
		asBadge: {
			table: { category: 'Theme and Layout' },
			control: { type: 'boolean' },
			defaultValue: false
		},	    
		outlined: {
			table: { category: 'Theme and Layout' },
			control: { type: 'boolean' },
			defaultValue: false
		},		
		onlyAvatar: {
			table: { category: 'Theme and Layout' },
			control: { type: 'boolean' },
			defaultValue: false
		},	
		size: {
			table: { category: 'Theme and Layout' },
			control: {
				type: 'select',
				options: ['mini', 'compact', 'default', 'large'],
			},
			defaultValue: 'mini'
		},
		letterBreak: {
			table: { category: 'Control' },
			control: { type: 'boolean' },
			defaultValue: false
		},
		clampLine: {
			table: { category: 'Control' },
			control: { type: 'number' },
			defaultValue: 1
		},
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

export const CSSTruncation = ({ ...args }: any) => {
	const [css] = useStyletron();
	return (
		<>
			<div className="m-s mb-l p-m d-flex align-items-center resizable-x border border-info border-dashed rounded overflow-hidden">
				<RoleIndicator
					{...args}
					className={css({maxWidth: '205px'}) + ' pr-s2 '}
				></RoleIndicator>
				<RoleIndicator
					{...args}
					className={css({maxWidth: '205px'}) + ' pr-s2 '}
				></RoleIndicator>
				<RoleIndicator
					{...args}
					className={css({maxWidth: '205px'}) + ' pr-s2 '}
				></RoleIndicator>
			</div>
		</>
	);
};
