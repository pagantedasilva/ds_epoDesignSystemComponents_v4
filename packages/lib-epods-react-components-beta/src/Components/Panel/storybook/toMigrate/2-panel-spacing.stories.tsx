import React from 'react';
import { storiesOf } from '@storybook/react';
import { Provider as StyletronProvider } from 'styletron-react';
import { Panel as EpoPanel } from '../../../Panel';
import { engine } from '../../../../../.storybook/StyletronEngine';

export default {
	title: 'Panel',
};

storiesOf('Information/Panel', module).add('Panel Spacing', () => (
	<StyletronProvider value={engine}>
		<div style={{ width: '400px', margin: '25px', marginTop: '25px' }}>
			<EpoPanel
				spacing="mt-xl"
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
	</StyletronProvider>
));
