//import { DocAvatar as Avatar } from './AvatarDoc';
import React from 'react';
import { getStorybookBaseTableConfig } from '../../../Utilities/types/SharedProps';
import { Avatar, AvatarProps } from '../';
import { Button } from '../../Button';
import { Textarea } from '../../Textarea';
import { useStyletron } from '../../../Themes';
import { FormControl } from '../../Form-control';

export default {
	title: 'Information/Avatar',
	component: Avatar,
	argTypes: {
		name: { table: { category: 'content' }, control: { type: 'text' }, defaultValue: 'Florinel Maierean' },
		size: { table: { category: 'content' }, control: { type: 'text' } },
		src: { table: { category: 'content' }, control: { type: 'text' } },
		//id: { table: { category: 'Root item properties' } },
		//...getStorybookBaseTableConfig,
	},
	parameters: {
		docs: {
			source: {},
			description: {
				component: '',
			},
		},
	},
};

export const Info = ({ name = 'Florinel Maierean', ...args }: AvatarProps) => {
	return (
		<>
			<Avatar {...args} name={name}></Avatar>
			<span className="ml-s">{name}</span>
		</>
	);
};

export const RefOverrides = () => {
	const myRef = React.createRef();
	const [value, setValue] = React.useState('');
	const [css, theme] = useStyletron();

	const f = function(k: any, v: any) {
		return k && v && typeof v !== 'number' ? '' + v : v;
	};

	return (
		<div>
			<>
				<Avatar
					name={'Florinel Maierean'}
					ref={myRef}
					overrides={{
						Root: {
							style: {
								backgroundColor: 'var(--epods--color-bg-primary)',
							},
						},
					}}
				></Avatar>
				<span className="ml-s">Florinel Maierean</span>
			</>
			<div className="m-xl p-l border rounded">
				<Button
					className="mb-l"
					onClick={() => {
						setValue('Check console log \n -------------------------\n\n' + JSON.stringify(myRef, f, 4));
						console.log(myRef);
					}}
				>
					Press to get the REF
				</Button>
				<FormControl label="Ref result">
					<Textarea id="ref" value={value} className={`mb-l ${css({ minHeight: '20rem' })}`}></Textarea>
				</FormControl>

				<FormControl label="Override">
					<Textarea
						id="override"
						className={css({ minHeight: '30rem' })}
						value={JSON.stringify(
							{
								Root: {
									style: {
										backgroundColor: 'var(--epods--color-primary)',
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
