import React from 'react';
import { Provider as StyletronProvider } from 'styletron-react';

import { storiesOf } from '@storybook/react';
import { action } from '@storybook/addon-actions';
import { boolean, number, select, text } from '@storybook/addon-knobs';
import { VARIANT } from 'baseui/tag';
import { ICONS } from 'components/icon/svg';

import { engine } from './0-tag-base.stories';
import { Icon } from '../../icon';
import { Tag } from '../index';
import DocTag from '../doc';

export default {
	title: 'Tag',
};

export const KINDS = ['neutral', 'primary', 'accent', 'positive', 'warning', 'negative'];

storiesOf('Playground|Information/Tag', module)
	.addParameters({
		info: {
			propTables: [DocTag],
		},
	})
	.add('Tag Playground', () => (
		<StyletronProvider value={engine}>
			<Tag
				variant={select('variant', Object.keys(VARIANT), 'light')}
				kind={select('kind', KINDS, 'neutral')}
				closeable={boolean('closeable', true)}
				allowed={boolean('allowed', true)}
				disabled={boolean('disabled', false)}
				displayMode={number('mode', 1)}
				onClick={action('clicked')}
				onActionClick={action('close action clicked')}
				onKeyDown={action('key down clicked')}
				onActionKeyDown={action('key down action clicked')}
				denied={<Icon icon={select('denied icon', Object.keys(ICONS), 'warning')}></Icon>}
			>
				{text('label', 'default')}
			</Tag>
		</StyletronProvider>
	));
