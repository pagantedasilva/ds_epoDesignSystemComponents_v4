import React from 'react';
import { storiesOf } from '@storybook/react';
import { Provider as StyletronProvider } from 'styletron-react';
import { engine } from '../../0-Welcome.stories';
import { Dialog as EpoDialog } from '../../../../src';
import { boolean, text, number } from '@storybook/addon-knobs';

export default {
	title: 'Dialog',
};

storiesOf('Dialog', module)
	.addParameters({
		info: { disable: false, propTables: [EpoDialog], inline: true },
	})
	.add('Dialog Playground', () => (
		<StyletronProvider value={engine}>
			<link href="https://fonts.googleapis.com/icon?family=Material+Icons" rel="stylesheet" />
			<div style={{ width: '400px', margin: '25px', marginTop: '25px' }}>
				<EpoDialog
					isOpen={boolean('isOpen', true)}
					header={text('header', 'Dialog Header')}
					icon={text('icon', 'warning')}
					primaryButton={boolean('Primary Button', false)}
					onPrimaryButton={(e: any) => alert('Primary' + e.target.value)}
					cancelButton={boolean('Cancel Button', false)}
					onCancelButton={(e: any) => alert('Cancel' + e.target.value)}
					allowed={boolean('allowed', true)}
					displayMode={number('displayMode', 0)}
				>
					<p>
						In the above code sample, clicking the button invokes a handler function that is passed into the
						child Color Form component via props from the parent Color component. This function then
						triggers the parent component to add the new color to the state, and triggers a re-render via
						the setState function.
					</p>
				</EpoDialog>
			</div>
		</StyletronProvider>
	));
