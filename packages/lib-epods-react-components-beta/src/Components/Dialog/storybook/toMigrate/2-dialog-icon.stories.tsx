import React from 'react';
import { storiesOf } from '@storybook/react';


import { Dialog as EpoDialog } from '../../';

export default {
	title: 'toMigrate/Dialog',
};

storiesOf('ToMigrate/Overlays/Dialog', module)
	.addParameters({ info: { disable: true } })
	.add('Dialog Icon', () => (
		<>
			<EpoDialog isOpen header="Dialog Header" icon="warning">
				<h4>Props:</h4>
				<p>
					<ul>
						<li>header=&quot;Dialog Header&quot;</li>
						<li>icon=&quot;warning&quot;</li>
					</ul>
				</p>
			</EpoDialog>
		</>
	));
