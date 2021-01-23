import React from 'react';
import { storiesOf } from '@storybook/react';
import { Provider as StyletronProvider } from 'styletron-react';
import { List as EpoList } from '../../';
import { engine } from '../../../../../.storybook/StyletronEngine';

export default {
	title: 'List',
};

storiesOf('Experimental/List', module).add('List base', () => (
	<StyletronProvider value={engine}>
		<h3>(Work in progress)</h3>
		<EpoList
			items={[
				{ label: 'Item One', disabled: true },
				{ label: 'Item Two' },
				{ label: 'Item Three' },
				{ label: 'Item Four' },
			]}
		/>
	</StyletronProvider>
));
