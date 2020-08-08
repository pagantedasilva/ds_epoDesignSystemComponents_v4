import React from 'react';
import { storiesOf } from '@storybook/react';
import { Provider as StyletronProvider } from 'styletron-react';
import { Accordion } from '../';
import { Panel } from '../../panel';
import { withKnobs } from '@storybook/addon-knobs';
import { Client as Styletron } from 'styletron-engine-atomic';
export const engine = new Styletron({ prefix: 'epo-accordion-' });

export default {
	title: 'Accordionl',
	decorators: [withKnobs],
};

storiesOf('Accordionl', module).add('Accordionl base', () => (
	<StyletronProvider value={engine}>
		<div style={{ width: '400px', margin: '25px', marginTop: '25px' }}>
			<Accordion onChange={({ expanded }: any) => console.log(expanded)}>
				<Panel title="Panel 1">Content 1</Panel>
				<Panel title="Panel 2">Content 2</Panel>
				<Panel title="Panel 3">Content 3</Panel>
			</Accordion>
		</div>
	</StyletronProvider>
));
