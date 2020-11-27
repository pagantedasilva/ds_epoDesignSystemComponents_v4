import React from 'react';
import { storiesOf } from '@storybook/react';
import { Provider as StyletronProvider } from 'styletron-react';
import { Item as EpoItem } from '../index';
import { Client as Styletron } from 'styletron-engine-atomic';
export const engine = new Styletron({ prefix: 'epo-item-' });

export default {
	title: 'Item',
};

storiesOf('Experimental/Item', module).add('Item basic', () => (
	<StyletronProvider value={engine}>
		<EpoItem>Label</EpoItem>
		<EpoItem>Label</EpoItem>
	</StyletronProvider>
));
