import React from 'react';
import { storiesOf } from '@storybook/react';
import { Provider as StyletronProvider } from 'styletron-react';
import { Input as EpoTextField } from '../../..';

// const engine
import { engine } from './1-input-base.stories';

export default {
	title: 'Input',
};

storiesOf('Form/Input', module).add('Input with Icon After', () => (
	<StyletronProvider value={engine}>
<<<<<<< HEAD
		<EpoTextField  placeholder="Placeholder" label="Input label" iconAfter="search" />
=======
		<div style={{ width: '400px', marginLeft: '40px' }}>
			<EpoTextField placeholder="Placeholder" label="Input label" iconAfter="search" />
		</div>
>>>>>>> 6d726e43b1a4a6827fc84f1189a1c71ab5c62da5
	</StyletronProvider>
));
