//import { DocAvatar as Avatar } from './AvatarDoc';
import React from 'react';
import { getStorybookBaseTableConfig } from '../../../Utilities/types/SharedProps';
import { Avatar, AvatarProps } from '../';

import { Title, Subtitle, Description, Primary, ArgsTable, Stories, PRIMARY_STORY } from '@storybook/addon-docs/blocks';
export default {
	title: 'Drupal/Information/Avatar',
	component: Avatar,
	argTypes: {
		name: { table: { category: 'content' }, control: { type: 'text' }, defaultValue: 'Florinel Maierean' },
		size: { table: { category: 'content' }, control: { type: 'text' } },
		src: { table: { category: 'content' }, control: { type: 'text' } },
		children: { table: { disable: true } },
		id: { table: { disable: true } },
		className: { table: { disable: true } },
		'root-ref': { table: { disable: true } },
		'root-role': { table: { disable: true } },
		'root-tabindex': { table: { disable: true } },
		'root-props': { table: { disable: true } },
	},
	parameters: {
		docs: {
			page: () => (
				<div className="docstable">
					<style>
						{
							' .sbdocs.sbdocs-content {max-width: none;width: 99%;} .sbdocs.sbdocs-wrapper{padding: 0}  .docstable table  tr th:not(:first-child):not(:last-child), .docstable table tr td:not(:first-child):not(:last-child) { display: none }'
						}
					</style>
					<Primary />
					<ArgsTable story={PRIMARY_STORY} />
				</div>
			),
		},
	},
};

export const Info = ({ name = 'Florinel Maierean', ...args }: AvatarProps) => {
	return (
		<div className="p-m d-flex align-items-center">
			<Avatar {...args} name={name}></Avatar>
			<span className="ml-s">{name}</span>
		</div>
	);
};
