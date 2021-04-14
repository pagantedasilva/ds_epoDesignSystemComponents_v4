import React from 'react';
import { storiesOf } from '@storybook/react';

import { List as EpoList } from '../../';

export default {
	title: 'toMigrate/List',
};

storiesOf('Experimental/List', module).add('List base', () => (
	<>
		<h1 style={{ color: 'red' }}>(NOT READY FOR USING)</h1>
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
