import * as React from 'react';
import { storiesOf } from '@storybook/react';
import { Button } from '../../..';
import { Provider as StyletronProvider } from 'styletron-react';
import { engine } from './0-button-info.stories';

export default {
	title: 'Button',
	component: Button,
};

storiesOf('Basics/Button/Examples', module).add('Button spacing', () => (
	<StyletronProvider value={engine}>
		<Button spacing="space-inline-s">
			Primary
		</Button>
		<Button theme="secondary" spacing="space-inline-m">
			Secondary
		</Button>
		<Button theme="tertiary" spacing="space-inline-l">
			Tertiary
		</Button>
		<Button theme="minimal">
			Minimal
		</Button>
	</StyletronProvider>
));
