import React from 'react';
import { storiesOf } from '@storybook/react';
import { Provider as StyletronProvider } from 'styletron-react';
import { Panel as EpoPanel, DropdownPanel, Icon } from '../../..';
import { withKnobs, text, boolean, number } from '@storybook/addon-knobs';
import { engine } from './0-textarea-info.stories';

export default {
	title: 'Panel',
	decorators: [withKnobs],
};

storiesOf('Panel', module)
	.addParameters({
		info: { disable: false, propTables: [EpoPanel], inline: true },
	})
	.add('Panel Playground', () => (
		<StyletronProvider value={engine}>
			<div style={{ width: '400px', margin: '25px', marginTop: '25px' }}>
				<EpoPanel
					allowed={boolean('allowed', false)}
					displayMode={number('mode', 0)}
					denied={'No access'}
					title={text('Panel title', 'Panel Title')}
					action={'Action'}
					onAction={(e: any) => alert('action' + e)}
				>
					{text('Panel content', 'Panel content')}
				</EpoPanel>
			</div>
		</StyletronProvider>
	));
