import React from 'react';
import { storiesOf } from '@storybook/react';

import { List as EpoList } from '../../';


export default {
	title: 'toMigrate/List',
};

storiesOf('Experimental/List', module).add('List base', () => (
	<>
		<h3>(Work in progress)</h3>
		<EpoList
			items={[
				{ label: 'Item One', disabled: true },
				{ label: 'Item Two' },
				{ label: 'Item Three' },
				{ label: 'Item Four' },
			]}
		/>
	</>
));
