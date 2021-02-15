import React from 'react';
import { storiesOf } from '@storybook/react';

import { List as EpoList } from '../../';
import { ListItemLabel, MenuAdapter, ARTWORK_SIZES } from 'baseui/list';

import { Icon } from '../../../Icon';

export default {
	title: 'toMigrate/List',
};

const ITEMS = Array.from({ length: 10 }, () => ({
	title: 'toMigrate/Jane Smith',
	subtitle: 'toMigrate/Senior Engineering Manager',
	icon: <Icon icon="search"></Icon>,
	name: 'search',
	label: 'Dosier search',
	tooltip: 'Dosier search',
	URL: '#',
	action: () => alert('Dosier Search'),
}));

/*
	{
		name: 'search',
		label: 'Dosier search',
		icon: 'search',
		tooltip: 'Dosier search',
		URL: '#',
		action: () => alert('Dosier Search'),
	},
	
*/

storiesOf('Experimental/List', module).add('List base custom sidebar', () => (
	<>
		<h3>(Work in progress)</h3>
		<EpoList
			items={ITEMS}
			onItemSelect={() => console.log('select')}
			overrides={{
				List: {
					style: {
						height: '300px',
						width: '450px',
					},
				},
				Option: {
					props: {
						overrides: {
							ListItem: {
								component: React.forwardRef((props: any, ref) => (
									<MenuAdapter
										{...props}
										ref={ref}
										artwork={() => props.item.icon}
										artworkSize={ARTWORK_SIZES.SMALL}
									>
										<ListItemLabel>{props.item.title}</ListItemLabel>
									</MenuAdapter>
								)),
							},
						},
					},
				},
			}}
		/>
	</>
));
