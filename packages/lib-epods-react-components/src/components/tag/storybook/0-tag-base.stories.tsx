import React, { ReactElement } from 'react';

import { storiesOf } from '@storybook/react';
import { Provider as StyletronProvider } from 'styletron-react';
import { Client as Styletron } from 'styletron-engine-atomic';
import { Tag } from '../index';
import DocTag from '../doc';

export const engine = new Styletron({ prefix: 'epo-tag-' });

export default {
	title: 'Tag',
};

storiesOf('Tag', module)
	.addParameters({
		info: {
			propTables: [DocTag],
		},
	})
	.add('Tag basic usage', () => (
		<StyletronProvider value={engine}>
			<Tag>default</Tag>
			<Tag>long text inside the tag</Tag>
		</StyletronProvider>
	));
