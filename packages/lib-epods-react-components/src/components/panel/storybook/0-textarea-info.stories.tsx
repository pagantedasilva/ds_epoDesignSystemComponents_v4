import * as React from 'react';
import { storiesOf } from '@storybook/react';
import { Textarea, Icon } from '../../..';
import { DocPanel } from '../doc';
import { Provider as StyletronProvider } from 'styletron-react';
import { Client as Styletron } from 'styletron-engine-atomic';
export const engine = new Styletron({ prefix: 'epo-panel-' });
import { State, Store } from '@sambego/storybook-state';
import { boolean, number, text } from '@storybook/addon-knobs';
import { action } from '@storybook/addon-actions';
import { Panel } from '../';

export default {
	title: 'Panel',
	component: Panel,
};

storiesOf('Information/Panel', module)
	.addParameters({
		info: {
			disable: false,
			propTables: [DocPanel],
			components: { panel: Panel },
			inline: true,
			source: true,
		},
	})
	.add('Panel info', () => (
		<StyletronProvider value={engine}>
			<Panel
				key="1"
				title={'Demo'}
				data-attr="Apareces"
				id="T-001"
				aria-errormessage="string"
				aria-label="string"
				aria-labelledby="string"
				aria-describedby="string"
				action="Action button"
				onAction={_e => alert('Clicked!')}
				onChange={(e: any) =>
					console.log(e.expanded ? 'onChange :: Expanded: true' : 'onChange :: Expanded: false')
				}
				onKeyDown={(e: KeyboardEvent) => console.log('onKeyDown :: Key down code: ' + e.keyCode)}
				onClick={(e: Event) => console.log('onClick :: ', e)}
			>
				Content of the panel
			</Panel>
		</StyletronProvider>
	));
