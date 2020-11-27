import React from 'react';
import { Provider as StyletronProvider } from 'styletron-react';

import { VARIANT } from 'baseui/tag';
import { storiesOf } from '@storybook/react';
import { engine } from './0-tag-base.stories';
import { Tag } from '../index';
import DocTag from '../doc';

export default {
	title: 'Tag',
};

const variants = Object.keys(VARIANT) as (keyof VARIANT)[];

storiesOf('Information/Tag', module)
	.addParameters({
		info: {
			source: false,
			propTables: [DocTag],
			text: `
			<Tag closeable={false} variant={variant} kind="neutral">
			neutral
			</Tag>
			<Tag closeable={false} variant={variant} kind="primary">
			primary
			</Tag>
			<Tag closeable={false} variant={variant} kind="accent">
			information
			</Tag>
			<Tag closeable={false} variant={variant} kind="positive">
			success
			</Tag>
			<Tag closeable={false} variant={variant} kind="warning">
			warning
			</Tag>
			<Tag closeable={false} variant={variant} kind="negative">
			error
			</Tag>
`,
		},
	})
	.add('Tag non-closeable/non-clickable', () => (
		<StyletronProvider value={engine}>
			{variants.map((variant, index) => (
				<React.Fragment key={index}>
					<Tag closeable={false} variant={variant} kind="neutral">
						neutral
					</Tag>
					<Tag closeable={false} variant={variant} kind="primary">
						primary
					</Tag>
					<Tag closeable={false} variant={variant} kind="accent">
						information
					</Tag>
					<Tag closeable={false} variant={variant} kind="positive">
						success
					</Tag>
					<Tag closeable={false} variant={variant} kind="warning">
						warning
					</Tag>
					<Tag closeable={false} variant={variant} kind="negative">
						error
					</Tag>
					<br />
					<br />
				</React.Fragment>
			))}
		</StyletronProvider>
	));
