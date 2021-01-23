import React from 'react';
import { storiesOf } from '@storybook/react';
import { Provider as StyletronProvider } from 'styletron-react';
import { Icon as EpoIcon } from '../../../Icon';
import { Item as EpoItem } from '../../';
import { engine } from '../../../../../.storybook/StyletronEngine';

export default {
	title: 'Item',
};

storiesOf('Experimental/Item', module).add('Item prefix', () => (
	<StyletronProvider value={engine}>
		<ul>
			<EpoItem artwork={() => <EpoIcon icon="check" size="42px" />} endEnhancer={() => <EpoIcon icon="check" />}>
				Label
				<br />
				<small>description</small>
			</EpoItem>
			<EpoItem artwork={() => <EpoIcon icon="check" size="32px" />} endEnhancer={() => <EpoIcon icon="check" />}>
				Label
				<br />
				<small>description</small>
			</EpoItem>
			<EpoItem artwork={() => <EpoIcon icon="check" />} endEnhancer={() => <EpoIcon icon="check" />}>
				Label
			</EpoItem>
			<EpoItem artwork={() => <EpoIcon icon="check" size="16px" />} endEnhancer={() => <EpoIcon icon="check" />}>
				Label
			</EpoItem>
		</ul>
	</StyletronProvider>
));
