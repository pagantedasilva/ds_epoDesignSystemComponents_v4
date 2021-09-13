import React, { useState } from 'react';

import { DocLink as Link } from './LinkDoc';
import { Link as SLink } from '../';
import '@epo/css-framework/lib/index.min.css';
import { ISmartProps } from '../types';
import { getStorybookBaseTableConfig } from '../../../Utilities/types/SharedProps';
import { Textarea } from '../../Textarea';
import { Button } from '../../Button';
import { useStyletron } from '../../../Themes';
import { FormControl } from '../../Form-control';

export default {
	title: 'Navigation/Link',
	component: Link,
	argTypes: {
		disabled: { table: { category: 'Theme and layout' } },
		iconBefore: { table: { category: 'Theme and layout' } },
		iconAfter: { table: { category: 'Theme and layout' } },
		children: { table: { disable: true } },
		as: { table: { category: 'Control' } },
		ref: { table: { disable: true } },
		id: { table: { category: 'Root item properties' } },
		...getStorybookBaseTableConfig,
	},
	parameters: {
		docs: {
			source: {
				// type: 'code' // It shows all code of story not only the button definition
			},
			description: {
				component: '',
			},
		},
	},
};

export const Info = (args: ISmartProps) => {
	const myRef = React.createRef<any>();
	return (
		<>
			<Link
				{...args}
				onMouseOver={() => console.log(myRef)}
				root-ref={myRef}
				className="m-s"
				data-attr="test-attr"
				tabIndex={0}
				aria-label="Link to nowhere"
				href={'javascript:void(0)'}
			>
				Link to nowhere
			</Link>
		</>
	);
};
export const Icons = (args: ISmartProps) => (
	<p>
		Lorem ipsum dolor, <Link href={'javascript:void(0)'}>Link text</Link> elit. Lorem ipsum dolor,{' '}
		<Link href={'javascript:void(0)'} iconBefore="open_in_new">
			Link text
		</Link>{' '}
		adipisicing. Sit amet,{' '}
		<Link href={'javascript:void(0)'} iconAfter="open_in_new">
			Link text
		</Link>
		.
	</p>
);

export const WithReactRouter = (args: ISmartProps) => {
	// This component simulates the React Router's <Link />
	function FakeLink({ to, ...rest }: { to: string } & React.ComponentProps<'span'>) {
		return <span data-to={to} {...rest} />;
	}

	return (
		<SLink iconBefore="account_balance" as={FakeLink} to="/foo">
			Menu Item
		</SLink>
	);
};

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
					padding: '1.6rem',
				}}
			>
				<SLink
					iconBefore="account_balance"
					ref={myRef}
					className={css({ color: 'darkslateblue', fontWeight: 800 })}
				>
					Menu Item
				</SLink>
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
						value={
							'StyledComponent. Overriden via className:\n-----------------------------------\n\n' +
							'className={css({ color: "darkslateblue", fontWeight: 800 })}'
						}
					></Textarea>
				</FormControl>
			</div>
		</div>
	);
};
