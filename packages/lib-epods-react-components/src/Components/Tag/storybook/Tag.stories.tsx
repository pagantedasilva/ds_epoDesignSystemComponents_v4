import React from 'react';

import { DocTag as Tag, IPropTypes } from './TagDoc';
import { ColorPalette } from '../../../Themes/base/colorPalette';
import { getStorybookBaseTableConfig } from '../../../Utilities/types/SharedProps';

export default {
	title: 'Information/Tag',
	component: Tag,
	argTypes: {
		closeable: { table: { category: 'Theme and layout' } },
		disabled: { table: { category: 'Theme and layout' } },
		isFocused: { table: { disable: true } },
		isHovered: { table: { disable: true } },
		customColor: { table: { category: 'Theme and layout' } },
		textColor: { table: { category: 'Theme and layout' } },
		actionHoverColor: { table: { category: 'Theme and layout' } },
		actionActiveColor: { table: { category: 'Theme and layout' } },
		hoverColor: { table: { category: 'Theme and layout' } },
		activeColor: { table: { category: 'Theme and layout' } },
		actionIconColor: { table: { category: 'Theme and layout' } },
		variant: { table: { category: 'Theme and layout' } },
		children: { table: { category: 'Content' } },
		title: { table: { disable: true } },
		onActionClick: { table: { category: 'Events' } },
		onActionKeyDown: { table: { category: 'Events' } },
		onClick: { table: { category: 'Events' } },
		onKeyDown: { table: { category: 'Events' } },
		id: { table: { category: 'Root item properties' } },
		...getStorybookBaseTableConfig,
	},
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
	return (
		<Tag onClick={() => alert('onClick event')} onActionClick={() => alert('onActionClick event')}>
			{label}
		</Tag>
	);
};

export const Variants = (args: IPropTypes) => {
	return (
		<>
			<Tag>{label}</Tag>
			<Tag variant="outlined">{label}</Tag>
		</>
	);
};

const tagColours = {
	negative: {
		customColor: ColorPalette.red50,
		hoverColor: ColorPalette.red100,
		activeColor: ColorPalette.red200,
	},
};

export const Color = (args: IPropTypes) => {
	return (
		<>
			<Tag>{label}</Tag>
			<Tag customColor={ColorPalette.red50} hoverColor={ColorPalette.red100} activeColor={ColorPalette.red200}>
				{label}
			</Tag>
			<Tag
				customColor={ColorPalette.green50}
				hoverColor={ColorPalette.green50}
				activeColor={ColorPalette.green50}
			>
				{label}
			</Tag>
		</>
	);
};

export const Disabled = (args: IPropTypes) => {
	return <Tag disabled>{label}</Tag>;
};

export const Closeable = (args: IPropTypes) => {
	const [showTag, setShowTag] = React.useState(true);
	return (
		<div>
			{showTag && (
				<Tag onClick={() => alert('onClick event')} onActionClick={() => setShowTag(false)}>
					{label}
				</Tag>
			)}
		</div>
	);
};

export const NonCloseable = (args: IPropTypes) => {
	return (
		<Tag closeable={false} onClick={() => alert('onClick event')}>
			{label}
		</Tag>
	);
};
