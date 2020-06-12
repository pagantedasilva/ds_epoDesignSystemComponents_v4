import React from 'react';
import { storiesOf } from '@storybook/react';
import { Provider as StyletronProvider } from 'styletron-react';
import { Tag as EpoTag, Icon } from '../../../../src';
import TagClosableExample from '../../Examples/TagClosableExample';
import { engine } from '../../0-Welcome.stories';
import { boolean, text, number } from '@storybook/addon-knobs';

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

storiesOf('Tag', module)
	.addParameters({
		info: { disable: false, propTables: [EpoTag], inline: true },
	})
	.add('Tag Playground', () => (
		<StyletronProvider value={engine}>
			<EpoTag
				type={'light'}
				closeable={boolean('closeable', true)}
				allowed={boolean('allowed', true)}
				displayMode={number('mode', 1)}
				denied={<Icon icon="warning" />}
			>
				light
			</EpoTag>
			<EpoTag
				type={'solid'}
				closeable={boolean('closeable', true)}
				allowed={boolean('allowed', true)}
				displayMode={number('mode', 1)}
				denied={<Icon icon="warning" />}
			>
				solid
			</EpoTag>
			<EpoTag
				type={'outlined'}
				closeable={boolean('closeable', true)}
				allowed={boolean('allowed', true)}
				displayMode={number('mode', 1)}
				denied={<Icon icon="warning" />}
			>
				outlined
			</EpoTag>

			<hr />
			<EpoTag
				numberRed={boolean('numberRed', true)}
				numberGreen={boolean('numberGreen', false)}
				closeable={false}
			>
				5
			</EpoTag>
			<EpoTag
				numberRed={boolean('numberRed', true)}
				numberGreen={boolean('numberGreen', false)}
				closeable={false}
			>
				100
			</EpoTag>
		</StyletronProvider>
	));
