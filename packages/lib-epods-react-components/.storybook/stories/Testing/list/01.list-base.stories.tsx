import React from 'react';
import { storiesOf } from '@storybook/react';
import { Provider as StyletronProvider } from 'styletron-react';
import { List as EpoList } from '../../../../src/components/list/index';
// import { select } from '@storybook/addon-knobs';

import { engine } from '../../0-Welcome.stories';

export default {
	title: 'List',
};

storiesOf('List', module).add('List base', () => (
	<StyletronProvider value={engine}>
		<EpoList
			items={[
				{ label: 'Item One', disabled: true },
				{ label: 'Item Two' },
				{ label: 'Item Three' },
				{ label: 'Item Four' },
			]}
		/>
	</StyletronProvider>
));
