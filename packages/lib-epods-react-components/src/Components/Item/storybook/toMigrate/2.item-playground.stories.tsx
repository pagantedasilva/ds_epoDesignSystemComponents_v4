import React from 'react';
import { storiesOf } from '@storybook/react';

import { Icon as EpoIcon } from '../../../Icon';
import { Item as EpoItem } from '../../';

export default {
	title: 'toMigrate/Item',
};

storiesOf('Experimental/Item', module).add('Item prefix', () => (
	<>
		<ul>
			<EpoItem
				artwork={() => <EpoIcon icon="check" size="4.2rem" />}
				endEnhancer={() => <EpoIcon icon="check" />}
			>
				Label
				<br />
				<small>description</small>
			</EpoItem>
			<EpoItem
				artwork={() => <EpoIcon icon="check" size="3.2rem" />}
				endEnhancer={() => <EpoIcon icon="check" />}
			>
				Label
				<br />
				<small>description</small>
			</EpoItem>
			<EpoItem artwork={() => <EpoIcon icon="check" />} endEnhancer={() => <EpoIcon icon="check" />}>
				Label
			</EpoItem>
			<EpoItem
				artwork={() => <EpoIcon icon="check" size="1.6rem" />}
				endEnhancer={() => <EpoIcon icon="check" />}
			>
				Label
			</EpoItem>
		</ul>
	</>
));
