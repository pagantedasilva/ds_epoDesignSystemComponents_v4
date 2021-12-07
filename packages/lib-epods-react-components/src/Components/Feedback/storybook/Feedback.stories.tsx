import React, { useState } from 'react';

import { Feedback, IPropTypes } from './FeedbackDoc';
import { getStorybookBaseTableConfig } from '../../../Utilities/types/SharedProps';
import { Textarea } from '../../Textarea';
import { Button } from '../../Button';
import { Feedback as _Feedback } from '../';
import { useStyletron } from '../../../Themes';
import { FormControl } from '../../Form-control';

export default {
	title: 'Overlays/Feedback',
	component: Feedback,
	argTypes: {
		kind: { table: { category: 'Theming and layout' } },
		closeable: { table: { category: 'Theming and layout' } },
		autoHideDuration: { table: { category: 'Theming and layout' } },
		displayTitleOnTooltip: { table: { category: 'Theming and layout' } },
		noEllipsis: { table: { category: 'Theming and layout' } },
		title: { table: { category: 'Content' } },
		text: { table: { category: 'Content' } },
		externalLink: { table: { category: 'Content' } },
		link: { table: { category: 'Content' } },
		children: { table: { category: 'Content' } },
		onClose: { table: { category: 'Events' }, action: 'onClose' },
		onBlur: { table: { category: 'Events' }, action: 'onBlur' },
		onFocus: { table: { category: 'Events' }, action: 'onFocus' },
		onMouseEnter: { table: { category: 'Events' }, action: 'onMouseEnter' },
		onMouseLeave: { table: { category: 'Events' }, action: 'onMouseLeave' },
		...getStorybookBaseTableConfig,
		key: { table: { category: 'React attributes' } },
	},
	parameters: {
		docs: {
			source: {
				type: 'code', // It shows all code of story not only the button definition
			},
			description: {
				component: '',
			},
		},
	},
};

export const Info = ({ text = 'Feedback message', kind = 'info', ...args }: IPropTypes) => (
	<Feedback text={text} kind={kind} {...args} />
);

export const Success = ({ text = 'Feedback message', ...args }: IPropTypes) => (
	<Feedback {...args} text={'Feedback message'} kind="positive" className="w-50" />
);
export const Warning = ({ text = 'Feedback message', ...args }: IPropTypes) => (
	<Feedback {...args} text={'Feedback message'} kind="warning" className="w-50" />
);
export const Error = ({ text = 'Feedback message', ...args }: IPropTypes) => (
	<Feedback {...args} text={'Feedback message'} kind="negative" className="w-50" />
);
export const Link = ({ text = 'Feedback message', link, ...args }: IPropTypes) => (
	<Feedback text={'Feedback message'} kind="negative" className="w-50" link={{ text: `Undo`, url: 'javascript:void(0)' }} />
);
export const Autohide = ({ text = 'Feedback message', ...args }: IPropTypes) => (
	<>
		<Feedback
			text={'Here is a clear explanation of the message props: autohide duration= 10000'}
			autoHideDuration={10000}
			kind="info"
		/>
		<br />
		<Feedback
			text={'Here is a clear explanation of the message props: autohide duration= 10000'}
			autoHideDuration={10000}
			kind="negative"
		/>
		<br />
		<Feedback
			text={'Here is a clear explanation of the message props: autohide duration= 10000'}
			kind="warning"
			autoHideDuration={10000}
		/>
		<br />
		<Feedback
			text={'Here is a clear explanation of the message props: autohide duration= 20000'}
			kind="positive"
			autoHideDuration={20000}
		/>
	</>
);
export const LongText = ({ text, ...args }: IPropTypes) => (
	<Feedback
		{...args}
		link={{ text: `Undo`, url: 'javascript:void(0)' }}
		displayTitleOnTooltip
		text={
			'Max text length: 150 characters (includes title, message and link text). If text length is more than 150 characters, we will show it with ellipsis. Lorem Ipsum is simply dummy text of the printing and typesetting industry. Max text length: 150 characters (includes title, message and link text). If text length is more than 150 characters, we will show it with ellipsis. Lorem Ipsum is simply dummy text of the printing and typesetting industry.'
		}
	/>
);
export const LongTextNoEllipsis = ({ text, ...args }: IPropTypes) => (
	<div>
		<_Feedback
			{...args}
			link={{ text: `Undo`, url: 'javascript:void(0)' }}
			displayTitleOnTooltip
			noEllipsis
			 className="w-50"
			overrides={{
				Body: {
					style: {
						fontSize: '0.8rem',
					},
				},
			}}
			text={
				'Max text length: 150 characters (includes title, message and link text). If text length is more than 150 characters, we will show it with ellipsis. Lorem Ipsum is simply dummy text of the printing and typesetting industry. Max text length: 150 characters (includes title, message and link text). If text length is more than 150 characters, we will show it with ellipsis. Lorem Ipsum is simply dummy text of the printing and typesetting industry.'
			}
		/>
	</div>
);

export const Tooltip = ({ text = 'Feedback message', link, ...args }: IPropTypes) => (
	<Feedback displayTitleOnTooltip text={text} link={{ text: `Undo`, url: 'javascript:void(0)' }} />
);

export const RefOverrides = () => {
	const myRef = React.createRef();
	const [value, setValue] = useState<any>('');

	const [css, theme] = useStyletron();

	const f = function(k: any, v: any) {
		return k && v && typeof v !== 'number' ? '' + v : v;
	};

	return (
		<div>
			<div
				style={{
					width: '60rem',
					padding: '1.6rem',
				}}
			>
				<_Feedback
					text={'Some text'}
					ref={myRef}
					overrides={{
						Body: {
							style: {
								borderTopLeftRadius: '5rem',
								borderTopRightRadius: '5rem',
								borderBottomLeftRadius: '5rem',
								borderBottomRightRadius: '5rem',
							},
						},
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
						id="overrides"
						readOnly
						className={css({ minHeight: '30rem' })}
						value={JSON.stringify(
							{
								Body: {
									style: {
										borderTopLeftRadius: '5rem',
										borderTopRightRadius: '5rem',
										borderBottomLeftRadius: '5rem',
										borderBottomRightRadius: '5rem',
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
