import React from 'react';
import { storiesOf } from '@storybook/react';

import { Notification as EpoNotification } from '../../../../src';
import { Provider as StyletronProvider } from 'styletron-react';
import { text, select, boolean, number, object } from '@storybook/addon-knobs';

import { engine } from '../../0-Welcome.stories';

export default {
	title: 'Notification',
};

const msg = 'You can save this operation on your personal action list';

//let expanded = false;
storiesOf('Notification', module)
	.addParameters({
		info: { disable: false, propTables: [EpoNotification], inline: true },
	})
	.add('Notification Playground', () => (
		<StyletronProvider value={engine}>
			<EpoNotification
				theme={select(
					'Theme',
					{
						info: 'info',
						warning: 'warning',
						top: 'error',
					},
					'info',
				)}
				text={text('Content', msg)}
				link={object('link', { text: `This is a link`, url: 'https://en.wikipedia.org/wiki/Hyperlink' })}
				allowed={boolean('allowed', true)}
				displayMode={number('displayMode', 0)}
			></EpoNotification>
		</StyletronProvider>
	));
