import React from 'react';

import { DocLink as Link, IPropTypes } from './LinkDoc';
import '@epo/css-framework-alpha/lib/index.min.css';
import { ISmartProps } from '../types';

export default {
	title: 'Navigation/Link',
	component: Link,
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

export const Info = (args: ISmartProps & React.ComponentProps<'a'>) => (
	<>
		<Link {...args} className="m-s" data-attr="test-attr" aria-attr="test-attr" tabIndex={1}>
			Link to nowhere
		</Link>
	</>
);

export const Icons = (args: ISmartProps & React.ComponentProps<'a'>) => (
	<p>
		Lorem ipsum dolor sit amet consectetur, <Link href={'#'}>Link text</Link> adipisicing elit. Lorem ipsum dolor
		sit amet consectetur,{' '}
		<Link href={'#'} iconBefore="open_in_new">
			Link text
		</Link>{' '}
		adipisicing elit. Lorem ipsum dolor sit amet consectetur,{' '}
		<Link href={'#'} iconAfter="open_in_new">
			Link text
		</Link>{' '}
		adipisicing elit.
	</p>
);
