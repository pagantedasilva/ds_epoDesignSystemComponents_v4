import React from 'react';
import { storiesOf } from '@storybook/react';
import { Provider as StyletronProvider } from 'styletron-react';
import { Input as EpoTextField } from '../';
import { FormControl } from '../../Form-control';

// const engine
import { engine } from './1-input-base.stories';

export default {
	title: 'Input',
};

storiesOf('Form/Input', module).add('Input with FormControl', () => (
	<StyletronProvider value={engine}>
		<FormControl
			label={'label'}
			caption={() => 'caption'}
			positive={false}
			error={false}
			disabled={false}
			required={true}
		>
			<EpoTextField placeholder="Placeholder" iconAfter="search" id="MarcusID" />
		</FormControl>
	</StyletronProvider>
));
