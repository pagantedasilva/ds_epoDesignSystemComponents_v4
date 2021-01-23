import React from 'react';
import { storiesOf } from '@storybook/react';
import { Provider as StyletronProvider } from 'styletron-react';
import { engine } from '../../../../../.storybook/StyletronEngine';
import { Dialog as EpoDialog } from '../../';

export default {
	title: 'Dialog',
};

storiesOf('Overlays/Dialog', module)
	.addParameters({ info: { disable: true } })
	.add('Dialog Icon', () => (
		<StyletronProvider value={engine}>
			<EpoDialog isOpen header="Dialog Header" icon="warning">
				<h4>Props:</h4>
				<p>
					<ul>
						<li>header=&quot;Dialog Header&quot;</li>
						<li>icon=&quot;warning&quot;</li>
					</ul>
				</p>
			</EpoDialog>
		</StyletronProvider>
	));
