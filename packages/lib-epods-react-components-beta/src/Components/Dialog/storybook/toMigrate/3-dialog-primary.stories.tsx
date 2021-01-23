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
	.add('Dialog Primary', () => (
		<StyletronProvider value={engine}>
			<EpoDialog isOpen header="Dialog Header" icon="warning" onPrimaryButton={() => console.log('primary')}>
				<h4>Props:</h4>
				<p>
					<ul>
						<li>header=&quot;Dialog Header&quot;</li>
						<li>icon=&quot;warning&quot;</li>
						<li>onPrimaryButton = EventMethod()</li>
					</ul>
				</p>
			</EpoDialog>
		</StyletronProvider>
	));
