import React from 'react';
import { storiesOf } from '@storybook/react';
import { Provider as StyletronProvider } from 'styletron-react';
import { Panel as EpoPanel } from '../../..';
import { withKnobs } from '@storybook/addon-knobs';
import { engine } from './0-textarea-info.stories';

export default {
	title: 'Panel',
	decorators: [withKnobs],
};

storiesOf('Information/Panel/Examples', module).add('Panel Spacing', () => (
	<StyletronProvider value={engine}>
		<div style={{ width: '400px', margin: '25px', marginTop: '25px' }}>
			<EpoPanel
				spacing="space-inset-l"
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
