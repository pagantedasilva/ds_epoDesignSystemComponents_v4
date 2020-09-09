import React from 'react';
import { storiesOf } from '@storybook/react';
import { Provider as StyletronProvider } from 'styletron-react';
import { Input } from '../../..';
import { DocInput } from '../../doc';
import { Demo } from '../story-components';
import { engine } from '../1-input-base.stories';

export default {
	title: 'Input',
};

storiesOf('Form/Drupal/Input', module)
.add('Input Base', () => (
	<StyletronProvider value={engine}>
		<Demo />
	</StyletronProvider>
));
