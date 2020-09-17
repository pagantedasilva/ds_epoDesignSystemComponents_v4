import * as React from 'react';
import { storiesOf } from '@storybook/react';
import { Breadcrumbs } from '../';
import { DocBreadcrumbs } from '../doc';
import { Provider as StyletronProvider } from 'styletron-react';
import { Client as Styletron } from 'styletron-engine-atomic';
export const engine = new Styletron({ prefix: 'epo-breadcrumbs-' });
import { Demo } from './story-components';

export default {
	title: 'Breadcrumbs',
	component: Breadcrumbs,
};

storiesOf('Navigation/Breadcrumbs', module)
	.addParameters({
		info: {
			disable: false,
			propTables: [DocBreadcrumbs],
			inline: true,
			source: false,
			text: `
			export const Demo = () => {				
				const values = [
					{ label: 'Home', url: '#' },
					{ label: 'Parent', url: '#' },
					{ label: 'Current' }
				];

				return (
					// Option 1
					<Breadcrumbs>
						<Link url="#">Home</Link>
						<Link url="#">Parent</Link>
						<span>Current</span>
					</Breadcrumbs>

					// Option 2
					<Breadcrumbs items={values} />
				);
			};`,
		},
	})
	.add('Breadcrumbs info', () => (
		<StyletronProvider value={engine}>
			<Demo />
		</StyletronProvider>
	));
