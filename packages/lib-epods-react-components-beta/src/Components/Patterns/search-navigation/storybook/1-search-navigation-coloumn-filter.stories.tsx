import React from 'react';
import { storiesOf } from '@storybook/react';
import { Provider as StyletronProvider } from 'styletron-react';
import { Client as Styletron } from 'styletron-engine-atomic';
import SearchNavigation from '../SearchNavigation';
export const engine = new Styletron({ prefix: 'epo-pattern-search-navigation-' });

export default {
	title: 'Patterns',
};

storiesOf('Patterns/Search navigation/Column filter', module).add('Search navigation column filter', () => (
	<StyletronProvider value={engine}>
		<SearchNavigation />
	</StyletronProvider>
));
