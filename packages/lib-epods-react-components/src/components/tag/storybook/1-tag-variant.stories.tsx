import React from 'react';
import { Provider as StyletronProvider } from 'styletron-react';

import { storiesOf } from '@storybook/react';
import { engine } from './0-tag-base.stories';
import { Tag } from '../index';

export default {
	title: 'Tag',
};

storiesOf('Information/Tag/Examples', module).add('Tag variants', () => (
	<StyletronProvider value={engine}>
		<Tag variant="light">light</Tag>
		<Tag variant="solid">solid</Tag>
		<Tag variant="outlined">outlined</Tag>
		{/* TODO: change to mdx documentation */}
		<br />
		<br />
		<br />
		<h2>Props:</h2>
		&lt;Tag variant=`light` /&gt;
		<br />
		&lt;Tag variant=`solid` /&gt;
		<br />
		&lt;Tag variant=`outlined` /&gt;
	</StyletronProvider>
));
