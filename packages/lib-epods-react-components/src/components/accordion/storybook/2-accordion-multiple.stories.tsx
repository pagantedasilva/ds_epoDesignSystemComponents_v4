import React from 'react';
import { storiesOf } from '@storybook/react';
import { Provider as StyletronProvider } from 'styletron-react';
import { Accordion } from '..';
import { Panel } from '../../panel';
import { withKnobs } from '@storybook/addon-knobs';
import { Client as Styletron } from 'styletron-engine-atomic';
import { engine } from './0-accordion-info.stories';

export default {
	title: 'Accordion',
	decorators: [withKnobs],
};

storiesOf('Accordion', module)
	.addParameters({
		info: {
			disable: true,
		},
	})
	.add('Accordion multiple', () => (
		<StyletronProvider value={engine}>
			<div style={{ width: '400px', margin: '25px', marginTop: '25px' }}>
				<Accordion onChange={({ expanded }: any) => console.log(expanded)} accordion={false}>
					<Panel title="Panel 1">Content 1</Panel>
					<Panel title="Panel 2">Content 2</Panel>
					<Panel title="Panel 3">Content 3</Panel>
				</Accordion>
			</div>
		</StyletronProvider>
	));
