import React from 'react';

import { DocLink as Link, IPropTypes } from './LinkDoc';
import { Link as SLink } from '../';
import '@epo/css-framework/lib/index.min.css';
import { ISmartProps } from '../types';
import { getStorybookBaseTableConfig } from '../../../Utilities/types/SharedProps';

import { Title, Subtitle, Description, Primary, ArgsTable, Stories, PRIMARY_STORY } from '@storybook/addon-docs/blocks';
export default {
	title: 'Drupal/Navigation/Link',
	component: Link,
	argTypes: {
		disabled: { table: { category: 'Theme and layout' } },
		iconBefore: { table: { category: 'Theme and layout' } },
		iconAfter: { table: { category: 'Theme and layout' } },
		children: { table: { disable: true } },
		as: { table: { disable: true } },
		// -----------------------------------
		id: { table: { disable: true } },
		key: { table: { disable: true } },
		ref: { table: { disable: true } },
		className: { table: { disable: true } },
		'root-ref': { table: { disable: true } },
		'root-role': { table: { disable: true } },
		'root-tabindex': { table: { disable: true } },
		'root-props': { table: { disable: true } },
		name: { table: { disable: true } },
		tabIndex: { table: { disable: true } },
		'input-props': { table: { disable: true } },
	},
	parameters: {
		docs: {
			page: () => (
				<div className="docstable">
					<style>
						{
							'#anchor--drupal-overlays-dialog--info {position: relative; z-index: 100;} .docstable table tr th:not(:first-child):not(:last-child), .docstable table tr td:not(:first-child):not(:last-child) { display: none }'
						}
					</style>
					{/* <Title />
			<Subtitle />
			<Description /> */}
					<Primary />
					<ArgsTable story={PRIMARY_STORY} />
					{/* <Stories /> */}
				</div>
			),
		},
	},
};

export const PlaygroundLite = ({ ...args }: IPropTypes) => {
	const myRef = React.createRef();
	return (
		<div className="p-m my-0 text-center ">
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
		</div>
	);
};
