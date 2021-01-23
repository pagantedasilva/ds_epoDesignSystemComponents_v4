import React from 'react';
import { storiesOf } from '@storybook/react';
import { Provider as StyletronProvider } from 'styletron-react';
import { Icon as EpoIcon } from '../../../Icon';
import { Item as EpoItem } from '../../';
import { engine } from '../../../../../.storybook/StyletronEngine';
import { Button } from '../../../Button';

export default {
	title: 'Item',
};

storiesOf('Experimental/Item', module).add('Item sufix', () => (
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
