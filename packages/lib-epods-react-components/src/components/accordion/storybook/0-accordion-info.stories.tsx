import * as React from 'react';
import { storiesOf } from '@storybook/react';
import { Accordion } from '../../..';
import { DocAccordion } from '../doc';
import { Provider as StyletronProvider } from 'styletron-react';
import { Client as Styletron } from 'styletron-engine-atomic';
export const engine = new Styletron({ prefix: 'epo-accordion-' });
import { Demo } from './story-components';

export default {
	title: 'Accordion',
	component: Accordion,
};

storiesOf('Experimental/Accordion', module)
	.addParameters({
		info: {
			disable: false,
			propTables: [DocAccordion],
			inline: true,
			source: false,
			text: `
			export const Demo = () => {
				return (
					<Accordion>
						<Panel title="Panel 1">Content 1</Panel>
						<Panel title="Panel 2">Content 2</Panel>
						<Panel title="Panel 3">Content 3</Panel>
					</Accordion>
				);
			};`,
		},
	})
	.add('Accordion info', () => (
		<StyletronProvider value={engine}>
			<Demo />
		</StyletronProvider>
	));
