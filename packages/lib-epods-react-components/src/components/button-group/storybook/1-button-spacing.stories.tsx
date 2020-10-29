import * as React from 'react';
import { storiesOf } from '@storybook/react';
import { ButtonGroup } from '../../..';
import { EpoButton as Button } from '../../..';
import { Provider as StyletronProvider } from 'styletron-react';
//import { host } from 'storybook-host';
import { Client as Styletron } from 'styletron-engine-atomic';
import { engine } from './0-button-info.stories';

export default {
	title: 'ButtonGroup',
	component: ButtonGroup,
};

storiesOf('Spacing|Basics/ButtonGroup', module).add('ButtonGroup Spacing', () => (
	<StyletronProvider value={engine}>
		<div style={{ padding: '8px', marginTop: '8px' }}>
			<div>
				<h3>Size variants</h3>
				<h4>Default size</h4>
				<div style={{ display: 'flex' }}>
					<ButtonGroup spacing="space-inline-l">
						<Button>One</Button>
						<Button>Two</Button>
						<Button>Three</Button>
					</ButtonGroup>
					<ButtonGroup>
						<Button iconBefore="chevron_left"></Button>
						<Button iconBefore="chevron_right"></Button>
					</ButtonGroup>
				</div>
			</div>
		</div>
	</StyletronProvider>
));
