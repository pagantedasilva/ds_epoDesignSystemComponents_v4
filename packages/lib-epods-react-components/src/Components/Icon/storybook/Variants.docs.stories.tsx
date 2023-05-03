import React from 'react';
import { MIcon, DIcon } from '..';

import { getStorybookBaseTableConfig, getStorybookFormTableConfig } from '../../../Utilities/types/SharedProps';
import { IIcon } from '../types';
import { Tooltip } from '../../Tooltip';
import { Search } from '../../../Icons/Search';

export default {
	title: 'Information/MIcon',
	component: MIcon,
	argTypes: {
		icon: { table: { category: 'Options' } },
		size: { table: { category: 'Options' } },
		color: { table: { category: 'Options' } },
		...getStorybookBaseTableConfig,
		...getStorybookFormTableConfig,
	},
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

export const Info = ({ ...args }: IIcon) => {
	const { icon = 'search', ...rest } = args;
	return <MIcon {...rest} icon={icon} />;
};

export const DecorativeIcon = ({ ...args }: IIcon) => {
	return <MIcon {...args} aria-hidden="true" icon="warning" />;
};

export const AlternativeText = ({ ...args }: IIcon) => {
	return <MIcon {...args} title="Global menu" icon="apps" />;
};

export const Sizes = ({ ...args }: IIcon) => {
	return (
		<>
			<MIcon {...args} icon="search" size="x-small" />
			<MIcon {...args} icon="search" size="small" />
			<MIcon {...args} icon="search" size="medium" />
			<Search {...args} size="large" />
			<Search {...args} size="x-large" />
		</>
	);
};

export const LazyIcons = ({ ...args }: IIcon) => {
	return (
		<>
			<DIcon {...args} icon="search" size="x-small" path="../../../Icons/" />
			<DIcon {...args} icon="search" size="small" path="../../../Icons/" />
			<DIcon {...args} icon="search" size="medium" path="../../../Icons/" />
			<DIcon {...args} icon="search" size="large" path="../../../Icons/" />
			<DIcon {...args} icon="search" size="x-large" path="../../../Icons/" />
		</>
	);
};

export const Colors = ({ ...args }: IIcon) => {
	return (
		<>
			<MIcon {...args} icon="search" color="validated" size="large" />
			<MIcon {...args} icon="search" color="error" size="large" />
			<MIcon {...args} icon="search" color="warning" size="large" />
			<MIcon {...args} icon="search" color="information" size="large" />
			<MIcon {...args} icon="search" color="magenta" size="large" />
		</>
	);
};

export const WithTooltip = ({ ...args }: IIcon) => {
	return (
		<Tooltip content="Hello :)" placement="bottom">
			<span>
				<MIcon tabindex={0} {...args} icon="warning"></MIcon>
			</span>
		</Tooltip>
	);
};
