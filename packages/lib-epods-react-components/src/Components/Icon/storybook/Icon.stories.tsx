import React from 'react';
import '@epo/css-framework/lib/index.min.css';
import { MIcon } from '..';
import { IIcon } from '../types';
import { Tooltip } from '../../Tooltip';

export default {
	title: 'Information/MIcon',
	component: MIcon,
	parameters: {
		layout: 'centered',
		docs: {
			source: {
				// type: 'code' // It shows all code of story not only the badge definition
			},
			description: {
				component: '',
			},
		},
	},
};
export const DecorativeIcon = ({ ...args }: IIcon) => {
	return <MIcon {...args} aria-hidden="true" icon="warning"></MIcon>;
};

export const AlternativeText = ({ ...args }: IIcon) => {
	return <MIcon {...args} aria-label="Global menu" title="Global menu" icon="apps" />;
};

export const WithTooltip = ({ ...args }: IIcon) => {
	return (
		<Tooltip content="Hello :)" placement="bottom">
			<span>
				<MIcon role="button" tabindex={0} {...args} icon="warning"></MIcon>
			</span>
		</Tooltip>
	);
};
