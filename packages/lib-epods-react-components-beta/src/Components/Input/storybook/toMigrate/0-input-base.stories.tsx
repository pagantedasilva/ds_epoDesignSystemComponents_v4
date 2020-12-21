import React from 'react';
import { storiesOf } from '@storybook/react';
import { Provider as StyletronProvider } from 'styletron-react';
import { Demo } from './story-components';
import { engine } from '../../../../../.storybook/StyletronEngine';

export default {
	title: 'Input',
};

storiesOf('Form/Input', module).add('Input Base', () => (
	<StyletronProvider value={engine}>
		<Demo />
	</StyletronProvider>
));
