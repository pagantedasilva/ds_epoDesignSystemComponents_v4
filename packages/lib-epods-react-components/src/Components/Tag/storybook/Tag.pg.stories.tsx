import React from 'react';

import { DocTag as Tag, IPropTypes } from './TagDoc';
import { ColorPalette } from '../../../Themes/base/colorPalette';
import { getStorybookBaseTableConfig } from '../../../Utilities/types/SharedProps';

import { Title, Subtitle, Description, Primary, ArgsTable, Stories, PRIMARY_STORY } from '@storybook/addon-docs/blocks';
import { TagProps } from '..';
export default {
	title: 'Drupal/Information/Tag',
	component: Tag,
	argTypes: {
		closeable: { table: { category: 'Theme and layout' } },
		disabled: { table: { category: 'Theme and layout' } },
		isFocused: { table: { disable: true } },
		isHovered: { table: { disable: true } },
		variant: { table: { category: 'Theme and layout' } },
		kind: {
			table: { category: 'Theme and layout' },
			options: ['neutral', 'positive', 'warning', 'negative'],
			control: { type: 'select' },
		},
		customColor: { table: { category: 'Theme and layout' }, control: { type: 'color' } },
		textColor: { table: { category: 'Theme and layout' }, control: { type: 'color' } },
		actionHoverColor: { table: { category: 'Theme and layout' }, control: { type: 'color' } },
		actionActiveColor: { table: { category: 'Theme and layout' }, control: { type: 'color' } },
		actionIconColor: { table: { category: 'Theme and layout' }, control: { type: 'color' } },
		children: { table: { disable: true } },
		title: { table: { disable: true } },
		onActionClick: { table: { disable: true } },
		onActionKeyDown: { table: { disable: true } },
		onClick: { table: { disable: true } },
		onKeyDown: { table: { disable: true } },
		// -----------------------------------
		id: { table: { disable: true } },
		key: { table: { disable: true } },
		ref: { table: { disable: true } },
		className: { table: { disable: true } },
		'root-ref': { table: { disable: true } },
		'root-role': { table: { disable: true } },
		'root-tabindex': { table: { disable: true } },
		'root-props': { table: { disable: true } },
		name: { table: { disable: true } },
		tabIndex: { table: { disable: true } },
		'input-props': { table: { disable: true } },
	},
	parameters: {
		docs: {
			page: () => (
				<div className="docstable">
					<style>
						{
							'#anchor--drupal-overlays-dialog--info {position: relative; z-index: 100;} .docstable table tr th:not(:first-child):not(:last-child), .docstable table tr td:not(:first-child):not(:last-child) { display: none }'
						}
					</style>
					{/* <Title />
			<Subtitle />
			<Description /> */}
					<Primary />
					<ArgsTable story={PRIMARY_STORY} />
					{/* <Stories /> */}
				</div>
			),
		},
	},
};

export const PlaygroundLite = (args: IPropTypes) => {
	return (
		<div className="p-m d-flex justify-content-center">
			<Tag {...args} onClick={() => alert('onClick event')} onActionClick={() => alert('onActionClick event')}>
				{'This is a tag'}
			</Tag>
		</div>
	);
};
