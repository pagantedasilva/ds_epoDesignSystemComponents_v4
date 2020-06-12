import React from 'react';
import { storiesOf } from '@storybook/react';
import { Provider as StyletronProvider } from 'styletron-react';
import { Tag as EpoTag } from '../../../../src';
import TagClosableExample from '../../Examples/TagClosableExample';
import { engine } from '../.././0-Welcome.stories';
import { boolean, text } from '@storybook/addon-knobs';

export default {
	title: 'Tag',
};

const tag = [
	{
		kind: 'neutral',
	},
	{
		kind: 'primary',
	},
	{
		kind: 'accent',
	},
];

storiesOf('Tag', module).add('Tag Base', () => (
	<StyletronProvider value={engine}>
		<EpoTag type={'light'} closeable={false}>
			light
		</EpoTag>
		<EpoTag type={'solid'} closeable={false}>
			solid
		</EpoTag>
		<EpoTag type={'outlined'} closeable={false}>
			outlined
		</EpoTag>
	</StyletronProvider>
));
