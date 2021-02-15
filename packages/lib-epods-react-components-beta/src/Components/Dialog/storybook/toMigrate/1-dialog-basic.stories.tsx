import React from 'react';
import { storiesOf } from '@storybook/react';


import { Dialog as EpoDialog } from '../../';

export default {
	title: 'toMigrate/Dialog',
};

storiesOf('ToMigrate/Overlays/Dialog', module)
	.addParameters({ info: { disable: true } })
	.add('Dialog Basic', () => (
		<>
			<EpoDialog isOpen header="Dialog Header">
				<h4>Props:</h4>
				<p>
					<ul>
						<li>header=&quot;Dialog Header&quot;</li>
					</ul>
				</p>
			</EpoDialog>
		</>
	));
