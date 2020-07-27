import React from 'react';
import { storiesOf } from '@storybook/react';
import { Provider as StyletronProvider } from 'styletron-react';
import { Tag as EpoTag } from '../../..';
import { engine } from './1-tag-base.stories';

export default {
	title: 'Tag',
};

storiesOf('Tag', module).add('Tag Numbers', () => (
	<StyletronProvider value={engine}>
		<EpoTag numberRed={true} closeable={false}>
			5
		</EpoTag>

		<EpoTag numberGreen={true} closeable={false}>
			100
		</EpoTag>
	</StyletronProvider>
));
