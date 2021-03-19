import React from 'react';

import { DocTag as Tag, IPropTypes } from './TagDoc';
import { ColorPalette } from '../../../Themes/base/colorPalette';

export default {
	title: 'Information/Tag',
	component: Tag,
	parameters: {
		docs: {
			source: {
				type: 'code',
			},
			description: {
				component: 'A tag contains concise text representing categories.',
			},
		},
	},
};

const label = 'This is a tag';

export const Base = (args: IPropTypes) => {
	return <Tag {...args}>{label}</Tag>;
};

export const Variants = (args: IPropTypes) => {
	return (
		<>
			<Tag {...args}>{label}</Tag>
			<Tag variant="outlined" {...args}>
				{label}
			</Tag>
		</>
	);
};

export const Color = (args: IPropTypes) => {
	return (
		<>
			<Tag {...args}>{label}</Tag>
			<Tag
				customColor={ColorPalette.cyan50}
				actionHoverColor={ColorPalette.cyan100}
				actionActiveColor={ColorPalette.cyan200}
				{...args}
			>
				{label}
			</Tag>
			<Tag
				customColor={ColorPalette.blueGrey50}
				actionHoverColor={ColorPalette.blueGrey100}
				actionActiveColor={ColorPalette.blueGrey200}
				{...args}
			>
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
