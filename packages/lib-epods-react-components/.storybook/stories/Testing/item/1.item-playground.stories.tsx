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

storiesOf('Item', module).add('Item basic', () => (
	<StyletronProvider value={engine}>
		<EpoItem>Label</EpoItem>
		<EpoItem>Label</EpoItem>
	</StyletronProvider>
));
