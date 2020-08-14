import React from 'react';
import { Provider as StyletronProvider } from 'styletron-react';

import { storiesOf } from '@storybook/react';
import { action } from '@storybook/addon-actions';
import { VARIANT } from 'baseui/tag';
import { engine } from './0-tag-base.stories';
import { Tag } from '../index';

export default {
	title: 'Tag',
};

const variants = Object.keys(VARIANT) as (keyof VARIANT)[];

storiesOf('Tag', module).add('Tag closeable/clickable', () => (
	<StyletronProvider value={engine}>
		{variants.map((variant, index) => (
			<React.Fragment key={index}>
				<Tag onClick={action('clicked')} variant={variant} kind="neutral">
					neutral
				</Tag>
				<Tag onClick={action('clicked')} variant={variant} kind="primary">
					primary
				</Tag>
				<Tag onClick={action('clicked')} variant={variant} kind="accent">
					information
				</Tag>
				<Tag onClick={action('clicked')} variant={variant} kind="positive">
					success
				</Tag>
				<Tag onClick={action('clicked')} variant={variant} kind="warning">
					warning
				</Tag>
				<Tag onClick={action('clicked')} variant={variant} kind="negative">
					error
				</Tag>
				<br />
			</React.Fragment>
		))}
		{/* TODO: change to mdx documentation */}
		<br />
		<br />
		<br />
		<h2>Props:</h2>
		&lt;Tag closeable=`true` onClick=
		{`() => {
            onClick('clicked');
          }`}
		/&gt;
	</StyletronProvider>
));
