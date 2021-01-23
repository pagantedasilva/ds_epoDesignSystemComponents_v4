import React from 'react';
import { Provider as StyletronProvider } from 'styletron-react';

import { storiesOf } from '@storybook/react';
import { Tag } from '../../';
import { engine } from '../../../../../.storybook/StyletronEngine';

export default {
	title: 'Tag',
};

storiesOf('Information/Tag', module).add('Tag variants', () => (
	<StyletronProvider value={engine}>
		<Tag variant="light">light</Tag>
		<Tag variant="solid">solid</Tag>
		<Tag variant="outlined">outlined</Tag>
		{/* TODO: change to mdx documentation */}
	</StyletronProvider>
));
