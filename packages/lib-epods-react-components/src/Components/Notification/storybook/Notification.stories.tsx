import React, { useState } from 'react';

import { Notification, IPropTypes } from './NotificationDoc';
import { getStorybookBaseTableConfig } from '../../../Utilities/types/SharedProps';
import { Textarea } from '../../Textarea';
import { Button } from '../../Button';
import { Notification as _Notification } from '../';
import { useStyletron } from '../../../Themes';
import { MIcon } from '../../Icon';
import { FormControl } from '../../Form-control';

export default {
	title: 'Overlays/Notification',
	component: Notification,
	argTypes: {
		theme: { table: { category: 'Theming and layout' } },
		closeable: { table: { category: 'Theming and layout' } },
		autoHideDuration: { table: { category: 'Theming and layout' } },
		title: { table: { category: 'Content' } },
		text: { table: { category: 'Content' } },
		layout: { table: { category: 'Content' } },
		externalLink: { table: { category: 'Content' } },
		link: { table: { category: 'Content' } },
		children: { table: { category: 'Content' } },
		onClose: { table: { category: 'Events' }, action: 'onClose' },
		onBlur: { table: { category: 'Events' }, action: 'onBlur' },
		onFocus: { table: { category: 'Events' }, action: 'onFocus' },
		onMouseEnter: { table: { category: 'Events' }, action: 'onMouseEnter' },
		onMouseLeave: { table: { category: 'Events' }, action: 'onMouseLeave' },
		id: { table: { category: 'Root item properties' } },
		...getStorybookBaseTableConfig,
		key: { table: { category: 'React properties' } },
	},
	parameters: {
		docs: {
			source: {
				///type: 'code' // It shows all code of story not only the button definition
			},
			description: {
				component: '',
			},
		},
	},
};

export const Info = ({
	text = 'User communication coming from the system or from another user, i.e., inbox message',
	externalLink = { text: 'Take action', action: () => alert('click') },
	link = { text: 'Open page', url: 'javascript:void(0)' },
	...args
}: IPropTypes) => (
	<Notification
		{...args}
		text={text}
		layout={<Button>Button in a layout</Button>}
		externalLink={externalLink}
		link={link}
	/>
);

export const Success = ({
	text = 'User communication coming from the system or from another user, i.e., inbox message',
	externalLink = { text: 'Take action', action: () => alert('click') },
	link = { text: 'Open page', url: 'javascript:void(0)' },
	...args
}: IPropTypes) => <Notification {...args} theme="positive" text={text} externalLink={externalLink} link={link} />;

export const Warning = ({
	text = 'User communication coming from the system or from another user, i.e., inbox message',
	externalLink = { text: 'Take action', action: () => alert('click') },
	link = { text: 'Open page', url: '#' },
	...args
}: IPropTypes) => {
	return <Notification theme="warning" text={text} externalLink={externalLink} link={link} />;
};

export const Error = ({
	text = 'User communication coming from the system or from another user, i.e., inbox message',
	externalLink = { text: 'Take action', action: () => alert('click') },
	link = { text: 'Open page', url: 'javascript:void(0)' },
	...args
}: IPropTypes) => <Notification {...args} theme="negative" text={text} externalLink={externalLink} link={link} />;

export const Neutral = ({
	text = 'User communication coming from the system or from another user, i.e., inbox message',
	externalLink = { text: 'Take action', action: () => alert('click') },
	link = { text: 'Open page', url: 'javascript:void(0)' },
	...args
}: IPropTypes) => (
	<Notification
		theme="neutral"
		text={'User communication coming from the system or from another user, i.e., inbox message'}
		externalLink={{ text: 'Take action', action: () => alert('click') }}
		link={{ text: 'Open page', url: 'javascript:void(0)' }}
	/>
);

export const MaxLength = ({
	text = 'Max text length: 200 characters. If text length is more than 200 characters, the text will be cut. Lorem Ipsum is simply dummy text of the printing and typesetting industry.',
	externalLink = { text: 'Take action', action: () => alert('click') },
	link = { text: 'Open page', url: 'javascript:void(0)' },
	...args
}: IPropTypes) => <Notification {...args} text={text} externalLink={externalLink} link={link} />;

export const Autohide = ({
	text = 'User communication coming from the system or from another user, i.e., inbox message',
	externalLink = { text: 'Take action', action: () => alert('click') },
	link = { text: 'Open page', url: 'javascript:void(0)' },
	...args
}: IPropTypes) => (
	<>
		<Notification
			text={'Here is a clear explanation of the message props: autohide'}
			theme="info"
			externalLink={{ text: 'Take action', action: () => alert('click') }}
			link={{ text: 'Open page', url: 'javascript:void(0)' }}
		/>
		<Notification
			text={'Here is a clear explanation of the message props: autohide'}
			theme="negative"
			externalLink={{ text: 'Take action', action: () => alert('click') }}
			link={{ text: 'Open page', url: 'javascript:void(0)' }}
		/>
		<Notification
			text={'Here is a clear explanation of the message props: autohide duration= 10000'}
			theme="warning"
			autoHideDuration={10000}
			externalLink={{ text: 'Take action', action: () => alert('click') }}
			link={{ text: 'Open page', url: 'javascript:void(0)' }}
		/>
		<Notification
			text={'Here is a clear explanation of the message props: autohide duration= 20000'}
			theme="positive"
			autoHideDuration={20000}
			externalLink={{ text: 'Take action', action: () => alert('click') }}
			link={{ text: 'Open page', url: 'javascript:void(0)' }}
		/>
	</>
);

export const noActions = ({
	text = 'User communication coming from the system or from another user, i.e., inbox message',
	externalLink,
	link,
	...args
}: IPropTypes) => <Notification {...args} text={text} />;

export const RefOverrides = () => {
	const myRef = React.createRef();
	const myIRef = React.createRef<HTMLInputElement>();
	const [value, setValue] = useState<any>('');
	const [ivalue, setIValue] = useState('');

	const [css, theme] = useStyletron();

	const f = function(k: any, v: any) {
		return k && v && typeof v !== 'number' ? '' + v : v;
	};

	const text = 'User communication coming from the system or from another user, i.e., inbox message';
	return (
		<div>
			<div
				style={{
					padding: '1.6rem',
				}}
			>
				<_Notification
					theme="positive"
					className={css({ position: 'fixed' })}
					ref={myRef}
					text={text}
					overrides={{
						Body: {
							style: {
								backgroundColor: 'var(--epods--color-lime-200)',
							},
						},
							CloseIcon : {
								component: ({...rest}) => <MIcon icon="warning" />
							}
					}}
				/>
			</div>
			<div className="m-xl p-l border rounded">
				<Button
					className="mb-l"
					onClick={() => {
						setValue('Check console log \n -------------------------\n\n ' + JSON.stringify(myRef, f, 4));
						console.log('myRef :: ', myRef);
					}}
				>
					Press to get the REF
				</Button>
				<FormControl label="Ref result">
					<Textarea
						id="ref"
						readOnly
						value={value}
						className={`mb-l ${css({ minHeight: '20rem' })}`}
					></Textarea>
				</FormControl>
				<FormControl label="Override">
					<Textarea
						id="override"
						readOnly
						className={css({ minHeight: '30rem' })}
						value={JSON.stringify(
							{
								Body: {
									style: {
										backgroundColor: 'var(--epods--color-lime-200)',
									},
								},
							},
							null,
							4,
						)}
					></Textarea>
				</FormControl>
			</div>
		</div>
	);
};
