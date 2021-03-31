import React from 'react';
import { Tag } from '../Tag';
import { Link } from '../Link';
import { Button } from '../Button';
import { Badge } from '../Badge';

const dataContent = {
	title: (
		<div>
			<p>Text</p>
		</div>
	),
	text: <p>Text</p>,
	tag: <Tag closeable={false}>Tag</Tag>,
	description: <p>Lorem ipsum dolor sit a</p>,
	link: <Link>Link</Link>,
	badge: <Badge theme="grey">1</Badge>,
	button: <Button theme="tertiary">Button</Button>,
};
export const exampleData = [
	{
		key: '0',
		data: {
			title: (
				<div>
					<p>Application</p>
				</div>
			),
			text: <p>Text</p>,
			tag: <Tag closeable={false}>Tag</Tag>,
			description: <p>Lorem ipsum dolor sit a</p>,
			link: <Link>Link</Link>,
			badge: <Badge theme="grey">1</Badge>,
			button: <Button theme="tertiary">Button</Button>,
		},
		children: [
			{
				key: '0-0',
				data: { ...dataContent },
				children: [],
			},
			{ key: '0-1', data: { ...dataContent }, children: [] },
			{ key: '0-2', data: { ...dataContent }, children: [] },
		],
	},
	{
		key: '1',
		data: {
			title: (
				<div>
					<p>Cloud</p>
				</div>
			),
			text: <p>Cloud text</p>,
			tag: <Tag closeable={false}>Tag</Tag>,
			description: <p>Lorem ipsum dolor sit a</p>,
			link: <Link>Link</Link>,
			badge: <Badge theme="grey">1</Badge>,
			button: <Button theme="tertiary">Button</Button>,
		},
		children: [
			{
				key: '0-0',
				data: { ...dataContent },
				children: [],
			},
			{ key: '0-1', data: { ...dataContent }, children: [] },
			{ key: '0-2', data: { ...dataContent }, children: [] },
		],
	},
	{
		key: '2',
		data: {
			title: (
				<div>
					<p>Desktop</p>
				</div>
			),
			text: <p>Desktop text</p>,
			tag: <Tag closeable={false}>Tag</Tag>,
			description: <p>Lorem ipsum dolor sit a</p>,
			link: <Link>Link</Link>,
			badge: <Badge theme="grey">1</Badge>,
			button: <Button theme="tertiary">Button</Button>,
		},
		children: [],
	},
	{
		key: '3',
		data: {
			title: (
				<div>
					<p>Downloads</p>
				</div>
			),
			text: <p>Downloads text</p>,
			tag: <Tag closeable={false}>Tag</Tag>,
			description: <p>Lorem ipsum dolor sit a</p>,
			link: <Link>Link</Link>,
			badge: <Badge theme="grey">1</Badge>,
			button: <Button theme="tertiary">Button</Button>,
		},
		children: [],
	},
];
