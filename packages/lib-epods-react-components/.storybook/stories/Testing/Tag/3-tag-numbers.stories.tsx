import React from 'react';
import { storiesOf } from '@storybook/react';
import { Provider as StyletronProvider } from 'styletron-react';
import { Tag as EpoTag } from '../../../../src';
import TagClosableExample from '../../Examples/TagClosableExample';
import { engine } from '../../0-Welcome.stories';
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
