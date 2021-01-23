import React from 'react';
import { storiesOf } from '@storybook/react';
import { Provider as StyletronProvider } from 'styletron-react';
import { Item as EpoItem } from '../../';
import { engine } from '../../../../../.storybook/StyletronEngine';

export default {
	title: 'Item',
};

storiesOf('Experimental/Item', module).add('Item basic', () => (
	<StyletronProvider value={engine}>
		<EpoItem>Label</EpoItem>
		<EpoItem>Label</EpoItem>
	</StyletronProvider>
));
