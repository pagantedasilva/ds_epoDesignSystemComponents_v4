import React from 'react';
import { storiesOf } from '@storybook/react';

import { Accordion } from '../../';
import { Panel } from '../../../Panel';

export default {
	title: 'toMigrate/Accordion',
};

storiesOf('Experimental/Accordion', module).add('Accordion multiple', () => (
	<div style={{ width: '40rem', margin: '2.5rem', marginTop: '2.5rem' }}>
		<Accordion onChange={({ expanded }: any) => console.log(expanded)} accordion={false}>
			<Panel title="Panel 1">Content 1</Panel>
			<Panel title="Panel 2">Content 2</Panel>
			<Panel title="Panel 3">Content 3</Panel>
		</Accordion>
	</div>
));
