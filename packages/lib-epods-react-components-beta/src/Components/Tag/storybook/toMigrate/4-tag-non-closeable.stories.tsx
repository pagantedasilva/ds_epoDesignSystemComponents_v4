import React from 'react';


import { VARIANT } from 'baseui/tag';
import { storiesOf } from '@storybook/react';
import { Tag } from '../../';


export default {
	title: 'toMigrate/Tag',
};

const variants = Object.keys(VARIANT) as (keyof VARIANT)[];

storiesOf('ToMigrate/Information/Tag', module)
	.addParameters({
		info: {
			source: false,
			propTables: [],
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
		<>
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
		</>
	));
