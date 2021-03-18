import React from 'react';

import { DocTag as aTag, IPropTypes } from './TagDoc';
import { Tag } from '..';

export default {
	title: 'Basics/Tag',
	component: Tag,
	parameters: {
		docs: {
			source: {
				type: 'code', // It shows all code of story not only the button definition
			},
			description: {
				component:
					'Buttons provide cues for actions and events. These fundamental components allow users to process actions or navigate an experience.',
			},
		},
	},
};

const label = 'This is a tag';

export const Base = (args: IPropTypes) => {
	return (
		<Tag actionHoverColor="red" {...args}>
			{label}
		</Tag>
	);
};

export const Variants = (args: IPropTypes) => {
	return (
		<>
			<Tag variant="solid" {...args}>
				{label}
			</Tag>
			<Tag color="#37474F" variant="outlined" {...args}>
				{label}
			</Tag>
		</>
	);
};

export const Color = (args: IPropTypes) => {
	return (
		<>
			<Tag {...args}>{label}</Tag>
			<Tag color="#E0F7FA" {...args}>
				{label}
			</Tag>
			<Tag color="#ECEFF1" {...args}>
				{label}
			</Tag>
		</>
	);
};

export const Disabled = (args: IPropTypes) => {
	return (
		<Tag disabled {...args}>
			{label}
		</Tag>
	);
};

export const Closeable = (args: IPropTypes) => {
	return <Tag {...args}>{label}</Tag>;
};

export const NonCloseable = (args: IPropTypes) => {
	return (
		<>
			<Tag closeable={false} {...args}>
				{label}
			</Tag>
		</>
	);
};
