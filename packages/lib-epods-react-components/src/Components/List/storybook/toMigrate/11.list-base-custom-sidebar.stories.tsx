import React from 'react';
import { storiesOf } from '@storybook/react';

import { List as EpoList } from '../../';
import { ListItemLabel, MenuAdapter, ARTWORK_SIZES } from 'baseui/list';

import { Icon } from '../../../Icon';

export default {
	title: 'toMigrate/List',
};

const ITEMS = Array.from({ length: 10 }, () => ({
	title: 'Jane Smith',
	subtitle: 'Senior Engineering Manager',
	icon: <Icon icon="search"></Icon>,
	name: 'search',
	label: 'Dosier search',
	tooltip: 'Dosier search',
	url: 'javascript:void(0)',
	action: () => alert('Dosier Search'),
}));

storiesOf('Experimental/List', module).add('List base custom sidebar', () => (
	<>
		<h1 style={{ color: 'red' }}>(NOT READY FOR USING)</h1>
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
