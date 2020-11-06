import React, { useState } from 'react';
import { storiesOf } from '@storybook/react';
import { Provider as StyletronProvider } from 'styletron-react';
import { Client as Styletron } from 'styletron-engine-atomic';
import SearchInputCombined from '../SearchInputCombined';

export const engine = new Styletron({ prefix: 'epo-pattern-si-comb-' });

export default {
	title: 'Patterns',
};


storiesOf('Patterns/Search input/Combined', module).add('Search input combined', () => (
	<StyletronProvider value={engine}>
		<SearchInputCombined />
	</StyletronProvider>
));
