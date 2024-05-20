import { ArgsTable, PRIMARY_STORY, Primary } from '@storybook/addon-docs';
import React from 'react';
import { useStyletron } from 'styletron-react';
import { RoleIndicator } from '..';
import { playgroundStyles } from '../../../Utilities/utils/Storybook/Customs';
import { Button } from '../../Button';
import { argTypes } from './config/argTypes';

export default {
	title: 'EPO/RoleIndicator/JS Signal Truncation',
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
		clampHeight: {
			table: { disable: true },
			control: { type: 'number' },
			defaultValue: 40
		},
		clampLine: {
			table: { category: 'Control' },
			control: { type: 'number' },
			defaultValue: 1
		},
		truncateOnSignal: {
			table: { category: 'Control' },
			control: { type: 'boolean', disable: true },
			defaultValue: true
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

export const JSSignalTruncation = ({ ...args }: any) => {
	const [signal, setSignal] = React.useState(true);
	const [css] = useStyletron();
	return (
		<>
			<div className="m-s mb-l p-m d-inl ine-flex align-items-center resizable-x border border-info border-dashed rounded">
				<RoleIndicator
					{...args}
					name="JuanAntonio surname01 surname02"
					truncateOnSignal={signal}
				></RoleIndicator>
			</div>			
			<Button
				className="ml-s"
				theme="secondary"
				onClick={(e) => {
					setSignal(e);
				}}
			>
				Send signal
			</Button>
			
		</>
	);
};
