import React from 'react';
import { storiesOf } from '@storybook/react';
import { Provider as StyletronProvider } from 'styletron-react';
import { engine } from '../../../../../.storybook/StyletronEngine';
import { Dialog } from '../../';

export default {
	title: 'Dialog',
};

storiesOf('Overlays/Dialog', module)
	.addParameters({ info: { disable: true } })
	.add('Dialog Full', () => (
		<StyletronProvider value={engine}>
			<Dialog
				isOpen
				header="Dialog Header"
				size="full"
				icon="warning"
				cancelButton="Alterntative text"
				onCancelButton={() => console.log('Cancel')}
			>
				<h4>Props:</h4>
				<p>
					<ul>
						<li>header=&quot;Dialog Header&quot;</li>
						<li>icon=&quot;warning&quot;</li>
						<li>size=&quot;full&quot;</li>
						<li>onCancelButton = EventMethod()</li>
						<li>cancelButton=&quot;Alterntative text&quot;</li>
					</ul>
				</p>
			</Dialog>
		</StyletronProvider>
	));
