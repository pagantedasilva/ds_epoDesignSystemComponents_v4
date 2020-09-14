import React from 'react';
import { storiesOf } from '@storybook/react';
import { Provider as StyletronProvider } from 'styletron-react';
import { Icon as EpoIcon } from '../../icon/index';
import { Item as EpoItem } from '../index';
//import { select } from '../.storybook/stories/Testing/item/@storybook/addon-knobs';

import { engine } from './1.item-playground.stories';
import { Button } from 'components/button/index';

export default {
	title: 'Item',
};

storiesOf('Experimental/Item/Examples', module).add('Item sufix', () => (
	<StyletronProvider value={engine}>
		<EpoItem
			artwork={() => <EpoIcon icon="check" />}
			endEnhancer={() => (
				<React.Fragment>
					<Button iconBefore="check" theme="secondary"></Button>
					<Button iconBefore="search" theme="secondary"></Button>
				</React.Fragment>
			)}
		>
			Label
		</EpoItem>
		<EpoItem
			artwork={() => <EpoIcon icon="check" />}
			endEnhancer={() => (
				<React.Fragment>
					<Button iconBefore="check" theme="secondary"></Button>
					<Button iconBefore="search" theme="secondary"></Button>
				</React.Fragment>
			)}
		>
			Label
		</EpoItem>
	</StyletronProvider>
));
