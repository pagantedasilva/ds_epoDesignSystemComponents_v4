import React from 'react';
import { storiesOf } from '@storybook/react';

import { Panel as EpoPanel } from '../../../Panel';


export default {
	title: 'toMigrate/Panel',
};

storiesOf('ToMigrate/Information/Panel', module).add('Panel Spacing', () => (
	<>
		<div style={{ width: '400px', margin: '25px', marginTop: '25px' }}>
			<EpoPanel
				className="mt-xl"
				disabled={false}
				key="1"
				onChange={(e: any) => console.log('onChange', e)}
				onClick={(e: any) => console.log('onClick', e)}
				onKeyDown={(e: any) => console.log('onKeyDown', e)}
				title={'Demo'}
			>
				Panel content
			</EpoPanel>
		</div>
	</>
));
