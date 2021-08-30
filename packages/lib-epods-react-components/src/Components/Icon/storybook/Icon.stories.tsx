import React from 'react';

import { getStorybookBaseTableConfig, getStorybookFormTableConfig } from '../../../Utilities/types/SharedProps';
import { DocMIcon as MIcon } from './IconDoc';
import { IIcon } from '../types';
import { StatefulTooltip } from 'baseui/tooltip';

export default {
	title: 'Information/MIcon',
	component: MIcon,
	argTypes: {
		icon: { table: { category: 'Options' } },
		size: { table: { category: 'Options' } },
		color: { table: { category: 'Options' } },
		presetSize: { table: { category: 'Options' } },
		presetColor: { table: { category: 'Options' } },
		...getStorybookBaseTableConfig,
		...getStorybookFormTableConfig,
	},
	parameters: {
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

export const Info = ({ ...args }: IIcon) => {
	const { icon = 'search', ...rest } = args;
	return <MIcon {...rest} icon={icon} />;
};

export const DecorativeIcon = ({ ...args }: IIcon) => {
	return <MIcon {...args} aria-hidden="true" icon="window_expand"></MIcon>;
};

export const AlternativeText = ({ ...args }: IIcon) => {
	return <MIcon {...args} aria-label="Global menu" title="Global menu" icon="apps" />;
};

export const EpoText = ({ ...args }: IIcon) => {
	return <MIcon {...args} aria-label="Global menu" title="Global menu" icon="search" />;
};

export const PresetSizes = ({ ...args }: IIcon) => {
	return (
		<>
			<MIcon {...args} aria-label="Global menu" title="Global menu" icon="search" presetSize="small" />
			<MIcon {...args} aria-label="Global menu" title="Global menu" icon="search" presetSize="medium" />
			<MIcon {...args} aria-label="Global menu" title="Global menu" icon="search" presetSize="large" />
			<MIcon {...args} aria-label="Global menu" title="Global menu" icon="search" presetSize="x-large" />
		</>
	);
};

export const PresetColors = ({ ...args }: IIcon) => {
	return (
		<>
			<MIcon {...args} icon="search" presetColor="validated" presetSize="large" />
			<MIcon {...args} icon="search" presetColor="error" presetSize="large" />
			<MIcon {...args} icon="search" presetColor="warning" presetSize="large" />
			<MIcon {...args} icon="search" presetColor="information" presetSize="large" />
		</>
	);
};

export const Tooltip = ({ ...args }: IIcon) => {
	return (
		<StatefulTooltip content={<span>Hello :)</span>}>
			<span>
				<MIcon role="button" tabindex={0} {...args} icon="warning"></MIcon>
			</span>
		</StatefulTooltip>
	);
};
