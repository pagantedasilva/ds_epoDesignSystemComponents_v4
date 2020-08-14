import React from 'react';
import { storiesOf } from '@storybook/react';
import { Provider as StyletronProvider } from 'styletron-react';
import { Tag as EpoTag, Icon } from '../../..';
import { engine } from './1-tag-base.stories';
import { action } from '@storybook/addon-actions';
import { boolean, number } from '@storybook/addon-knobs';

export default {
	title: 'Tag',
};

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
				onClick={action('dropdown-onOpen')}
				onActionClick={action('dropdown-onClose')}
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
