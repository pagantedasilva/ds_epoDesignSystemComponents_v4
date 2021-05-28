import React from 'react';

import { DocFeedback as Feedback, IPropTypes } from './FeedbackDoc';
import { getStorybookBaseTableConfig } from '../../../Utilities/types/SharedProps';

import { Title, Subtitle, Description, Primary, ArgsTable, Stories, PRIMARY_STORY } from '@storybook/addon-docs/blocks';
export default {
	title: 'Drupal/Overlays/Feedback',
	component: Feedback,
	argTypes: {
		kind: { table: { category: 'Theming and layout' } },
		closeable: { table: { category: 'Theming and layout' } },
		tooltip: { table: { category: 'Theming and layout' } },
		autoHideDuration: { table: { category: 'Theming and layout' } },
		title: { table: { category: 'Content' } },
		text: {
			table: { category: 'Content' },
			defaultValue: 'Feedback message message message message message message',
		},
		externalLink: { table: { disable: true } },
		link: { table: { disable: true } },
		children: { table: { disable: true } },
		onClose: { table: { disable: true } },
		onBlur: { table: { disable: true } },
		onFocus: { table: { disable: true } },
		onMouseEnter: { table: { disable: true } },
		onMouseLeave: { table: { disable: true } },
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
							' .sbdocs.sbdocs-content {max-width: none;width: 99%;} .sbdocs.sbdocs-wrapper{padding: 0}  #anchor--drupal-overlays-dialog--info     {position: relative; z-index: 100;} .docstable table tr th:not(:first-child):not(:last-child), .docstable table tr td:not(:first-child):not(:last-child) { display: none }'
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

export const PlaygroundLite = ({
	text = 'Feedback message message message message message message',
	...args
}: IPropTypes) => {
	return (
		<div
			className="p-m my-0"
			style={{
				width: '500px',
			}}
		>
			<Feedback {...args} text={text} />
		</div>
	);
};
