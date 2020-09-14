import React from 'react';
import { storiesOf } from '@storybook/react';
import { Provider as StyletronProvider } from 'styletron-react';
import { List as EpoList } from '../index';

import { engine } from './01.list-base.stories';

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

storiesOf('Experimental/List/Examples', module).add('List grouped', () => (
	<StyletronProvider value={engine}>
		<h3>(Work in progress)</h3>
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
