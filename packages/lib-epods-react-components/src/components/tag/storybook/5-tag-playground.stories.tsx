import React from 'react';
import { Provider as StyletronProvider } from 'styletron-react';

import { storiesOf } from '@storybook/react';
import { action } from '@storybook/addon-actions';
import { boolean, number, select } from '@storybook/addon-knobs';
import { VARIANT } from 'baseui/tag';
import { ICONS } from 'components/icon/svg';

import { engine } from './0-tag-base.stories';
import { Icon } from '../../icon';
import { Tag } from '../index';

export default {
	title: 'Tag',
};

const variants = Object.keys(VARIANT) as (keyof VARIANT)[];

storiesOf('Tag', module)
	.addParameters({
		info: { disable: false, propTables: [Tag], inline: true },
	})
	.add('Tag Playground', () => (
		<StyletronProvider value={engine}>
			{variants.map((variant, index) => (
				<React.Fragment key={index}>
					<Tag
						variant={variant}
						kind={'neutral'}
						closeable={boolean('closeable', true)}
						allowed={boolean('allowed', true)}
						disabled={boolean('disabled', false)}
						displayMode={number('mode', 1)}
						onClick={action('clicked')}
						onActionClick={action('clicked')}
						onActionKeyDown={action('clicked')}
						denied={<Icon icon={select('denied icon', Object.keys(ICONS), 'warning')}></Icon>}
					>
						neutral
					</Tag>
					<Tag
						variant={variant}
						kind="primary"
						closeable={boolean('closeable', true)}
						allowed={boolean('allowed', true)}
						disabled={boolean('disabled', false)}
						displayMode={number('mode', 1)}
						onClick={action('clicked')}
						onActionClick={action('clicked')}
						denied={<Icon icon={select('denied icon', Object.keys(ICONS), 'warning')}></Icon>}
					>
						primary
					</Tag>
					<Tag
						variant={variant}
						kind="accent"
						closeable={boolean('closeable', true)}
						allowed={boolean('allowed', true)}
						disabled={boolean('disabled', false)}
						displayMode={number('mode', 1)}
						onClick={action('clicked')}
						onActionClick={action('clicked')}
						denied={<Icon icon={select('denied icon', Object.keys(ICONS), 'warning')}></Icon>}
					>
						information
					</Tag>
					<Tag
						variant={variant}
						kind="positive"
						closeable={boolean('closeable', true)}
						allowed={boolean('allowed', true)}
						disabled={boolean('disabled', false)}
						displayMode={number('mode', 1)}
						onClick={action('clicked')}
						onActionClick={action('clicked')}
						denied={<Icon icon={select('denied icon', Object.keys(ICONS), 'warning')}></Icon>}
					>
						success
					</Tag>
					<Tag
						variant={variant}
						kind="warning"
						closeable={boolean('closeable', true)}
						allowed={boolean('allowed', true)}
						disabled={boolean('disabled', false)}
						displayMode={number('mode', 1)}
						onClick={action('clicked')}
						onActionClick={action('clicked')}
						denied={<Icon icon={select('denied icon', Object.keys(ICONS), 'warning')}></Icon>}
					>
						warning
					</Tag>
					<Tag
						variant={variant}
						kind="negative"
						closeable={boolean('closeable', true)}
						allowed={boolean('allowed', true)}
						disabled={boolean('disabled', false)}
						displayMode={number('mode', 1)}
						onClick={action('clicked')}
						onActionClick={action('clicked')}
						denied={<Icon icon={select('denied icon', Object.keys(ICONS), 'warning')}></Icon>}
					>
						error
					</Tag>
					<br />
				</React.Fragment>
			))}
		</StyletronProvider>
	));
