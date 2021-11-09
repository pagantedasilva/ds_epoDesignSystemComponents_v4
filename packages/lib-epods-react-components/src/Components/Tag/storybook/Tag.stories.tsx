import React from 'react';

import { IPropTypes, Tag } from './TagDoc';
import { ColorPalette } from '../../../Themes/base/colorPalette';
import { getStorybookBaseTableConfig } from '../../../Utilities/types/SharedProps';
import { Textarea } from '../../Textarea';
import { Button } from '../../Button';
import { Tag as _Tag } from '../';
import { useStyletron } from '../../../Themes';
import { FormControl } from '../../Form-control';

export default {
	title: 'Information/Tag',
	component: Tag,
	argTypes: {
		closeable: { table: { category: 'Theme and layout' } },
		disabled: { table: { category: 'Theme and layout' } },
		isFocused: { table: { disable: true } },
		isHovered: { table: { disable: true } },
		customColor: { table: { category: 'Theme and layout' } },
		theme: { table: { category: 'Theme and layout' } },
		textColor: { table: { category: 'Theme and layout' } },
		actionHoverColor: { table: { category: 'Theme and layout' } },
		actionActiveColor: { table: { category: 'Theme and layout' } },
		hoverColor: { table: { category: 'Theme and layout' } },
		activeColor: { table: { category: 'Theme and layout' } },
		actionIconColor: { table: { category: 'Theme and layout' } },
		// variant: { table: { category: 'Theme and layout' } },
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
		<Tag onClick={() => alert('onClick event')} onActionClick={() => alert('onActionClick event')} {...args}>
			{label}
		</Tag>
	);
};

export const Themes = (args: IPropTypes) => {
	return (
		<>
			<Tag
				onClick={() => alert('onClick event')}
				onActionClick={() => alert('onActionClick event')}
				{...args}
				theme="indigo"
			>
				{'indigo'}
			</Tag>
			<Tag
				onClick={() => alert('onClick event')}
				onActionClick={() => alert('onActionClick event')}
				{...args}
				theme="cyan"
			>
				{'cyan'}
			</Tag>
			<Tag
				onClick={() => alert('onClick event')}
				onActionClick={() => alert('onActionClick event')}
				{...args}
				theme="blue-grey"
			>
				{'blue-grey'}
			</Tag>
			<Tag
				onClick={() => alert('onClick event')}
				onActionClick={() => alert('onActionClick event')}
				{...args}
				theme="outline"
			>
				{'outline'}
			</Tag>
			<Tag
				onClick={() => alert('onClick event')}
				onActionClick={() => alert('onActionClick event')}
				{...args}
				disabled
				theme="indigo"
			>
				{'indigo'}
			</Tag>
			<Tag
				onClick={() => alert('onClick event')}
				onActionClick={() => alert('onActionClick event')}
				{...args}
				disabled
				theme="cyan"
			>
				{'cyan'}
			</Tag>
			<Tag
				onClick={() => alert('onClick event')}
				onActionClick={() => alert('onActionClick event')}
				{...args}
				disabled
				theme="blue-grey"
			>
				{'blue-grey'}
			</Tag>
			<Tag
				onClick={() => alert('onClick event')}
				onActionClick={() => alert('onActionClick event')}
				{...args}
				disabled
				theme="outline"
			>
				{'outline'}
			</Tag>
		</>
	);
};

// export const Variants = (args: IPropTypes) => {
// 	return (
// 		<>
// 			<Tag>{label}</Tag>
// 			{/* <Tag variant="outlined">{label}</Tag> */}
// 			<Tag theme="outline">{label}</Tag>
// 		</>
// 	);
// };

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

export const Disabled = () => {
	return <Tag disabled>{label}</Tag>;
};

export const Closeable = () => {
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

export const NonCloseable = () => {
	return (
		<Tag closeable={false} onClick={() => alert('onClick event')}>
			{label}
		</Tag>
	);
};

export const RefOverrides = () => {
	const myRef = React.createRef();
	const [value, setValue] = React.useState<any>('');
	const [svalue, setSValue] = React.useState([20]);

	const [css] = useStyletron();

	const f = function(k: any, v: any) {
		return k && v && typeof v !== 'number' ? '' + v : v;
	};

	return (
		<div>
			<div
				style={{
					padding: '1.6rem',
					width: '50rem',
				}}
			>
				<_Tag
					ref={myRef}
					overrides={{
						Root: {
							style: {
								borderTopLeftRadius: '0.4rem',
								borderTopRightRadius: '0.4rem',
								borderBottomLeftRadius: '0.4rem',
								borderBottomRightRadius: '0.4rem',
								height: '2rem',
							},
						},
						Text: {
							style: {
								fontSize: '1.4rem',
							},
						},
						Action: {
							style: {
								borderTopLeftRadius: '0rem',
								borderTopRightRadius: '0.4rem',
								borderBottomLeftRadius: '0rem',
								borderBottomRightRadius: '0.4rem',
								height: '2rem',
								marginLeft: '0.3rem',
								marginRight: '0rem',
								width: 'auto',
							},
						},
					}}
				>
					{label}
				</_Tag>
			</div>
			<div className="m-xl p-l border rounded">
				<Button
					className="mb-l"
					onClick={() => {
						setValue('Check console log \n -------------------------\n ' + JSON.stringify(myRef, f, 4));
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
								Root: {
									style: {
										borderTopLeftRadius: '0.4rem',
										borderTopRightRadius: '0.4rem',
										borderBottomLeftRadius: '0.4rem',
										borderBottomRightRadius: '0.4rem',
										height: '2rem',
										paddingRight: '0.2rem',
									},
								},
								Text: {
									style: {
										fontSize: '1.4rem',
									},
								},
								Action: {
									style: {
										borderTopLeftRadius: '0rem',
										borderTopRightRadius: '0.4rem',
										borderBottomLeftRadius: '0rem',
										borderBottomRightRadius: '0.4rem',
										height: '2rem',
										marginLeft: '0.3rem',
										marginRight: '0rem',
										width: 'auto',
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
