import React from 'react';
import { storiesOf } from '@storybook/react';

import { Item as EpoItem } from '../../';


export default {
	title: 'toMigrate/Item',
};

storiesOf('Experimental/Item', module).add('Item basic', () => (
	<>
		<EpoItem>Label</EpoItem>
		<EpoItem>Label</EpoItem>
	</>
));
