import React from 'react';
import { storiesOf } from '@storybook/react';
import { Provider as StyletronProvider } from 'styletron-react';
import { List as EpoList } from '../../../../src/components/list/index';
import { StatefulMenu } from 'baseui/menu';
// import { select } from '@storybook/addon-knobs';

import { engine } from '../../0-Welcome.stories';

export default {
	title: 'List',
};

const ITEMS = {
	__ungrouped: [{ id: 'Black', color: '#000000' }],
	Blueish: [
		{ id: 'AliceBlue', color: '#F0F8FF' },
		{ id: 'Aqua', color: '#00FFFF' },
		{ id: 'Aquamarine', color: '#7FFFD4' },
	],
	Whiteish: [
		{ id: 'AntiqueWhite', color: '#FAEBD7' },
		{ id: 'Azure', color: '#F0FFFF' },
		{ id: 'Beige', color: '#F5F5DC' },
	],
};

storiesOf('List', module).add('List grouped', () => (
	<StyletronProvider value={engine}>
		<EpoList
			items={ITEMS}
			onItemSelect={({ item }: any) => console.log(item)}
			overrides={{
				List: {
					style: {
						width: '200px',
					},
				},
				Option: {
					props: {
						getItemLabel: (item: any) => item.id,
					},
				},
			}}
		/>
	</StyletronProvider>
));
