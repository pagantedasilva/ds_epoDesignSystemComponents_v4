import React from 'react';
import { storiesOf } from '@storybook/react';

import { Notification as EpoNotification } from '../../..';
import { Provider as StyletronProvider } from 'styletron-react';
import { text, select, boolean, number, object } from '@storybook/addon-knobs';

import { engine } from './1-notification-base.stories';
import { DocNotification } from '../doc';

export default {
	title: 'Notification',
};

const msg = 'You can save this operation on your personal action list';

//let expanded = false;
storiesOf('Playground|Overlays/Notification', module)
	.addParameters({
		info: { disable: false, propTables: [DocNotification], inline: true },
	})
	.add('Notification playground', () => (
		<StyletronProvider value={engine}>
			<EpoNotification
				kind={select(
					'kind',
					{
						info: 'info' as any,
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
