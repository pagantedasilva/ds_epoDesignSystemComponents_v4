import React from 'react';
import { storiesOf } from '@storybook/react';

import { Demo } from './story-components';


export default {
	title: 'Input',
};

storiesOf('Form/Input', module).add('Input Base', () => (
	<>
		<Demo />
	</>
));
