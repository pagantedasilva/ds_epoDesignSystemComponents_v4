import React from 'react';

import { DocLink as Link, IPropTypes } from './LinkDoc';
import { Link as SLink } from '../';
import '@epo/css-framework-alpha/lib/index.min.css';
import { ISmartProps } from '../types';
import { getStorybookBaseTableConfig } from '../../../Utilities/types/SharedProps';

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
				aria-label="asdf"
			>
				Link to nowhere
			</Link>
		</>
	);
};
export const Icons = (args: ISmartProps) => (
	<p>
		Lorem ipsum dolor, <Link href={'#'}>Link text</Link> elit. Lorem ipsum dolor,{' '}
		<Link href={'#'} iconBefore="open_in_new">
			Link text
		</Link>{' '}
		adipisicing. Sit amet,{' '}
		<Link href={'#'} iconAfter="open_in_new">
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
		<SLink iconBefore="account_balance" as={FakeLink} to={'/asdf'}>
			{/* to={'/asd'} */}
			Menu Item
		</SLink>
	);
};
