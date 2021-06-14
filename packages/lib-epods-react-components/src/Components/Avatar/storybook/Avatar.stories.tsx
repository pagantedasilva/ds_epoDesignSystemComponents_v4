//import { DocAvatar as Avatar } from './AvatarDoc';
import React from 'react';
import { getStorybookBaseTableConfig } from '../../../Utilities/types/SharedProps';
import { Avatar, AvatarProps } from '../';

export default {
	title: 'Information/Avatar',
	component: Avatar,
	argTypes: {
		name: { table: { category: 'content' }, control: { type: 'text' }, defaultValue: 'Florinel Maierean' },
		size: { table: { category: 'content' }, control: { type: 'text' } },
		src: { table: { category: 'content' }, control: { type: 'text' } },
		//id: { table: { category: 'Root item properties' } },
		//...getStorybookBaseTableConfig,
	},
	parameters: {
		docs: {
			source: {},
			description: {
				component: '',
			},
		},
	},
};

export const Info = ({ name = 'Florinel Maierean', ...args }: AvatarProps) => {
	return (
		<>
			<Avatar {...args} name={name}></Avatar>
			<span className="ml-s">{name}</span>
		</>
	);
};
