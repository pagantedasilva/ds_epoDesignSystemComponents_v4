import React from 'react';
import { storiesOf } from '@storybook/react';
import { Provider as StyletronProvider } from 'styletron-react';
import { Client as Styletron } from 'styletron-engine-atomic';
export const engine = new Styletron({ prefix: 'epo-spinner-' });
import { withKnobs } from '@storybook/addon-knobs';
import { DocSpinner } from '../doc';
import { Spinner } from '..';

export default {
	title: 'Spinner',
	decorators: [withKnobs],
};
storiesOf('Overlays/Spinner', module)
	.addParameters({
		info: {
			disable: false,
			propTables: [DocSpinner],
			inline: true,
			source: false,
			text: `
		export const Demo = () => {
			return (
				<Spinner />
			);
		};`,
		},
	})
	.add('Spinner info', () => {
		return (
			<StyletronProvider value={engine}>
				<Spinner />
			</StyletronProvider>
		);
	});
