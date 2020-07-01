import React from 'react';
import { storiesOf } from '@storybook/react';
import { Provider as StyletronProvider } from 'styletron-react';
import { Icon as EpoIcon } from '../../../../src/components/icon/index';
import { Item as EpoItem } from '../../../../src/components/item/index';
//import { select } from '../.storybook/stories/Testing/item/@storybook/addon-knobs';

import { engine } from '../../0-Welcome.stories';
import { Button } from 'components/button/index';

export default {
	title: 'Item',
};

storiesOf('Item', module).add('Item sufix', () => (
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
