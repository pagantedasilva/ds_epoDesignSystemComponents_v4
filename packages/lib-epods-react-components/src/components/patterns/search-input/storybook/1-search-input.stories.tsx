import React, { useState } from 'react';
import { storiesOf } from '@storybook/react';
import { Provider as StyletronProvider } from 'styletron-react';
import { Client as Styletron } from 'styletron-engine-atomic';
import SearchInput from '../SearchInput';

export const engine = new Styletron({ prefix: 'epo-pattern-si-' });

export default {
	title: 'Patterns',
};

storiesOf('Patterns/Search input/Base ', module).add('Search input', () => (
	<StyletronProvider value={engine}>
		<SearchInput />
	</StyletronProvider>
));
