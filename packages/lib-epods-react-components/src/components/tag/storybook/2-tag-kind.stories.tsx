import React from 'react';
import { Provider as StyletronProvider } from 'styletron-react';

import { storiesOf } from '@storybook/react';
import { engine } from './0-tag-base.stories';
import { Tag } from '../index';

export default {
	title: 'Tag',
};

storiesOf('Tag', module).add('Tag kinds', () => (
	<StyletronProvider value={engine}>
		<Tag kind="neutral">neutral</Tag>
		<Tag kind="primary">primary</Tag>
		<Tag kind="accent">information</Tag>
		<Tag kind="positive">success</Tag>
		<Tag kind="warning">warning</Tag>
		<Tag kind="negative">error</Tag>
		{/* TODO: change to mdx documentation */}
		<br />
		<br />
		<br />
		<h2>Props:</h2>
		&lt;Tag kind=`neutral` /&gt;
		<br />
		&lt;Tag kind=`primary` /&gt;
		<br />
		&lt;Tag kind=`accent` /&gt;
		<br />
		&lt;Tag kind=`positive` /&gt;
		<br />
		&lt;Tag kind=`accent` /&gt;
		<br />
		&lt;Tag kind=`primary` /&gt;
		<br />
		&lt;Tag kind=`accent` /&gt;
	</StyletronProvider>
));
