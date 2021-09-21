import React from 'react';

import { DocBadge as Badge, IPropTypes } from './BadgeDoc';
import { Badge as _Badge } from '../';
import '@epo/css-framework/lib/index.min.css';
import { getStorybookBaseTableConfig } from '../../../Utilities/types/SharedProps';
import { Button } from '../../Button';
import { Textarea } from '../../Textarea';
import { useStyletron } from '../../../Themes';
import { FormControl } from '../../Form-control';

export default {
	title: 'Information/Badge',
	component: Badge,
	// argTypes: { onClick: { action: 'clicked' } }
	argTypes: {
		theme: { table: { category: 'Theme and layout' } },
		children: { table: { category: 'Content' } },
		id: { table: { category: 'Root item properties' } },
		...getStorybookBaseTableConfig,
	},
	parameters: {
		docs: {
			source: {
				// type: 'code' // It shows all code of story not only the badge definition
			},
			description: {
				component: '',
			},
		},
	},
};
export const Info = ({ children = 50, ...args }: IPropTypes) => {
	return (
		<>
			<Badge {...args}>{children}</Badge>
		</>
	);
};
export const Themes = ({ children = 'Badge', ...args }: IPropTypes) => {
	return (
		<>
			<Badge className="mr-l" theme="red">
				5
			</Badge>
			<Badge className="mr-l" theme="green">
				20
			</Badge>
			<Badge className="mr-l" theme="grey">
				400
			</Badge>
			<Badge>5000</Badge>
		</>
	);
};

export const Placement = ({ children = 50, ...args }: IPropTypes) => {
	const [css] = useStyletron();
	return (
		<>
			<Button iconBefore="search">
				<Badge theme="green" className={`position-absolute ${css({ right: '-25%', top: '-25%' })}`}>1</Badge>
			</Button>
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
				<_Badge ref={myRef} className={css({ backgroundColor: 'purple' })}>
					50
				</_Badge>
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
						value={'Customizable via className: \n\n className={css({ backgroundColor: "purple" })}'}
					></Textarea>
				</FormControl>
			</div>
		</div>
	);
};
