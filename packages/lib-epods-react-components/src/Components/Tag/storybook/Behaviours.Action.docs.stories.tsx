import React from 'react';

import { IPropTypes, Tag } from './TagDoc';
import { ColorPalette } from '../../../Themes/base/colorPalette';
import { getStorybookBaseTableConfig } from '../../../Utilities/types/SharedProps';
import { Textarea } from '../../Textarea';
import { Button } from '../../Button';
import { Tag as _Tag } from '..';
import { useStyletron } from '../../../Themes';
import { FormControl } from '../../Form-control';

export default {
	title: 'Information/Tag/Behaviours/Actions',
	component: Tag,
	argTypes: {
		closeable: { table: { category: 'Theme and layout' } },
		disabled: { table: { category: 'Theme and layout' } },
		isFocused: { table: { disable: true } },
		isHovered: { table: { disable: true } },
		customColor: { table: { category: 'Theme and layout' } },
		variant: { table: { category: 'Theme and layout', disable: true } },
		theme: { table: { category: 'Theme and layout' } },
		kind: {
			table: { category: 'Theme and layout', disable: false },
			options: ['neutral', 'positive', 'warning', 'negative'],
			control: { type: 'select' },
		},
		size: {
			table: { category: 'Theme and layout' },
			control: { type: 'select' },
			options: ['default', 'compact'],
		},
		textColor: { table: { category: 'Theme and layout' } },
		actionHoverColor: { table: { category: 'Theme and layout' } },
		actionActiveColor: { table: { category: 'Theme and layout' } },
		hoverColor: { table: { category: 'Theme and layout' } },
		activeColor: { table: { category: 'Theme and layout' } },
		actionIconColor: { table: { category: 'Theme and layout' } },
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



export const Actions = () => {
	const [showTag, setShowTag] = React.useState(true);
	return (
		<div>
			{showTag && (
				<Tag onClick={() => console.log('onClick event')} onActionClick={() => setShowTag(false)}>
					{label}
				</Tag>
			)}

			<Tag closeable={false} onClick={() => console.log('onClick event')}>
				{label}
			</Tag>
		</div>
	);
};

