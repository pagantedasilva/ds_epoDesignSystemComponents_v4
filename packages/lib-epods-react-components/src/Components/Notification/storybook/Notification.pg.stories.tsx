import React from 'react';

import MemoNotification, { DocNotification as Notification, IPropTypes } from './NotificationDoc';
import { getStorybookBaseTableConfig } from '../../../Utilities/types/SharedProps';

import { Title, Subtitle, Description, Primary, ArgsTable, Stories, PRIMARY_STORY } from '@storybook/addon-docs/blocks';
export default {
	title: 'Drupal/Overlays/Notification',
	component: Notification,
	argTypes: {
		theme: { table: { category: 'Theming and layout' } },
		closeable: { table: { category: 'Theming and layout' } },
		//tooltip: { table: { category: 'Theming and layout' } },
		autoHideDuration: { table: { category: 'Theming and layout' } },
		title: { table: { disable: true } },
		text: {
			table: { category: 'Content' },
			defaultValue: 'User communication coming from the system or from another user, i.e., inbox message',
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
	text = 'User communication coming from the system or from another user, i.e., inbox message',
	externalLink = { text: 'Take action', action: () => alert('click') },
	link = { text: 'Open page', url: 'javascript:void(0)' },
	...args
}: IPropTypes) => (
	<div
		className="p-m my-0"
		style={{
			width: '500px',
		}}
	>
		<Notification {...args} text={text} externalLink={externalLink} link={link} />
	</div>
);
