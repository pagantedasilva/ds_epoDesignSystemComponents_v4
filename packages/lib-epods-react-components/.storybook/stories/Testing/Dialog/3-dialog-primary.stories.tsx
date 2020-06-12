import React from 'react';
import { storiesOf } from '@storybook/react';
import { Provider as StyletronProvider } from 'styletron-react';
import { engine } from '../../0-Welcome.stories';
import { Dialog as EpoDialog } from '../../../../src';
import { boolean, text } from '@storybook/addon-knobs';

export default {
	title: 'Dialog',
};

storiesOf('Dialog', module).add('Dialog Primary', () => (
	<StyletronProvider value={engine}>
		<link href="https://fonts.googleapis.com/icon?family=Material+Icons" rel="stylesheet" />
		<h2 style={{ paddingTop: '25px', paddingLeft: '25px' }}>Dialog</h2>
		<hr />
		<div style={{ width: '400px', margin: '25px', marginTop: '25px' }}>
			<EpoDialog isOpen header="Dialog Header" icon="warning" primaryButton>
				<p>
					In the above code sample, clicking the button invokes a handler function that is passed into the
					child Color Form component via props from the parent Color component. This function then triggers
					the parent component to add the new color to the state, and triggers a re-render via the setState
					function.
				</p>
			</EpoDialog>
		</div>
	</StyletronProvider>
));
