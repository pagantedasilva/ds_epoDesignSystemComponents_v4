import React from 'react';
import { storiesOf } from '@storybook/react';
import { Provider as StyletronProvider } from 'styletron-react';
import { Input as EpoTextField } from '../../..';
import { Client as Styletron } from 'styletron-engine-atomic';
export const engine = new Styletron({ prefix: 'epo-input-' });

export default {
	title: 'Input',
};

storiesOf('Input', module).add('Input Base', () => (
	<StyletronProvider value={engine}>
		<EpoTextField allowed={true} placeholder="Placeholder" />
	</StyletronProvider>
));
