import React from 'react';

import { DocNotification as _Notification, IPropTypes } from './NotificationDoc';

import { Primary, ArgsTable, PRIMARY_STORY } from '@storybook/addon-docs/blocks';
import { Notification, NotificationFooter } from '..';
import { playgroundStyles, PlaceholderComponent } from '../../../Utilities/utils/Storybook/Customs';
import { Link } from '../../Link';
import { Button } from '../../Button';
export default {
	title: 'Drupal/Overlays/Notification',
	component: Notification,
	argTypes: {
		theme: { table: { category: 'Theming and layout' } },
		closeable: { table: { category: 'Theming and layout' }, type: 'boolean' },
		autoHideDuration: {
			table: { category: 'Theming and layout' },
			type: 'number',
			name: (
				<>
					{'autoHideDuration'} <small style={{ color: '#666' }}>{'(ms)'}</small>
				</>
			),
		},
		title: { table: { disable: true } },
		text: {
			table: { category: 'Content' },
			defaultValue: 'User communication coming from the system or from another user, i.e., inbox message',
		},
		customContent: { table: { category: 'Non-properties' }, type: 'boolean', defaultValue: false },
		layout: { table: { disable: true } },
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
					<style>{playgroundStyles}</style>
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
		}: IPropTypes & { customContent: boolean }) => (
			<div
				className="px-m my-0"
				style={{
					height: '15rem',
				}}
			>
				<Notification {...args} text={text} externalLink={externalLink} link={link}>
					{args.customContent && <PlaceholderComponent />}
				</Notification>
			</div>
		);
