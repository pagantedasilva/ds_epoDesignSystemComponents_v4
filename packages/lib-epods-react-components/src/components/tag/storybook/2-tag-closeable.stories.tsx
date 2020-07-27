import React from 'react';
import { storiesOf } from '@storybook/react';
import { Provider as StyletronProvider } from 'styletron-react';
import { Tag as EpoTag } from '../../..';
import { engine } from './1-tag-base.stories';

export default {
	title: 'Tag',
};

storiesOf('Tag', module).add('Tag Closeable', () => (
	<StyletronProvider value={engine}>
		<EpoTag type={'light'}>light</EpoTag>
		<EpoTag type={'solid'}>solid</EpoTag>
		<EpoTag type={'outlined'}>outlined</EpoTag>
	</StyletronProvider>
));
