import React, { useState } from 'react';

import { Link, LinkProps } from '../';
import { getStorybookBaseTableConfig } from '../../../Utilities/types/SharedProps';
import { Textarea } from '../../Textarea';
import { Button } from '../../Button';
import { useStyletron } from '../../../Themes';
import { FormControl } from '../../Form-control';
import { Caption } from '../../Typography'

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

export const Info = (args: LinkProps) => {
	const myRef = React.createRef<any>();

	return (
		<>
			<Link
				{...args}
				onMouseOver={() => console.log('Info story ref', myRef)}
				root-ref={myRef}
				data-attr="test-attr"
				tabIndex={0}
				aria-label="Open document"
				href={'javascript:void(0)'}
				size="default"
			>
				Open document
			</Link>
		</>
	);
};

export const Inherit = (args: LinkProps) => (
	<>
		<h1>
			This is a <Link href={'#'} iconAfter="open_in_new">Link</Link> in a H1 header.
		</h1>
		<h2>
			This is a <Link href={'#'} iconAfter="open_in_new">Link</Link> in a H2 header.
		</h2>
		<p>
			This is a <Link href={'#'} iconAfter="open_in_new">Link</Link> in a P paragraph.
		</p>
		<Caption>
			This is a <Link href={'#'} iconAfter="open_in_new">Link</Link> in a Caption paragraph.
		</Caption>
	</>
);
export const Icons = (args: LinkProps) => (
	<p>
		Go to{' '}
		<Link href={'javascript:void(0)'} iconAfter="open_in_new" size="mini">
			Patent Workbench (PWB)
		</Link>
	</p>
);

export const Sizes = (args: LinkProps) => {
	const myRef = React.createRef<any>();

	return (
		<div style={{ display: 'flex', alignItems: 'center', flexDirection: 'column' }}>
			<div>
				<Link
					{...args}
					onMouseOver={() => console.log('Info story ref', myRef)}
					root-ref={myRef}
					data-attr="test-attr"
					tabIndex={0}
					aria-label="Open document"
					href={'javascript:void(0)'}
					size="default"
				>
					Default link
				</Link>
			</div>
			<div>
				<Link
					{...args}
					onMouseOver={() => console.log('Info story ref', myRef)}
					root-ref={myRef}
					data-attr="test-attr"
					tabIndex={0}
					aria-label="Open document"
					href={'javascript:void(0)'}
					size="compact"
				>
					Compact link
				</Link>
			</div>
			<div>
				<Link
					{...args}
					onMouseOver={() => console.log('Info story ref', myRef)}
					root-ref={myRef}
					data-attr="test-attr"
					tabIndex={0}
					aria-label="Open document"
					href={'javascript:void(0)'}
					size="mini"
				>
					Mini link
				</Link>
			</div>
			<div>
				<Link
					{...args}
					onMouseOver={() => console.log('Info story ref', myRef)}
					root-ref={myRef}
					data-attr="test-attr"
					tabIndex={0}
					aria-label="Open document"
					href={'javascript:void(0)'}
					size="25px"
				>
					25px font-size link
				</Link>
			</div>
		</div>
	);
};

export const WithReactRouter = (args: LinkProps) => {
	// This component simulates the React Router's <Link />
	function FakeLink({ to, ...rest }: { to: string } & React.ComponentProps<'span'>) {
		return <span data-to={to} {...rest} />;
	}

	return (
		<Link iconBefore="account_balance" as={FakeLink} to="/foo">
			Menu Item
		</Link>
	);
};

export const RefOverrides = () => {
	const myRef = React.createRef();
	const [value, setValue] = useState<any>('');

	const [css] = useStyletron();

	const f = function (k: any, v: any) {
		return k && v && typeof v !== 'number' ? '' + v : v;
	};

	return (
		<div>
			<div
				style={{
					padding: '16px',
				}}
			>
				<Link
					iconBefore="account_balance"
					ref={myRef}
					className={css({ color: 'darkslateblue', fontWeight: 800 })}
				>
					Menu Item
				</Link>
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
						className={`mb-l ${css({ minHeight: '200px' })}`}
					></Textarea>
				</FormControl>

				<FormControl label="Override">
					<Textarea
						id="override"
						readOnly
						className={css({ minHeight: '300px' })}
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
