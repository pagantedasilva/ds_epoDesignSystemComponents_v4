import React from 'react';
import { storiesOf } from '@storybook/react';
import { Provider as StyletronProvider } from 'styletron-react';
import { Icon as EpoIcon } from '../../../../src/components/icon/index';
import { Item as EpoItem } from '../../../../src/components/item/index';
//import { select } from '../.storybook/stories/Testing/item/@storybook/addon-knobs';

import { engine } from '../../0-Welcome.stories';

export default {
	title: 'Item',
};

storiesOf('Item', module).add('Item prefix', () => (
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
