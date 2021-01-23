import React from 'react';
import { storiesOf } from '@storybook/react';
import { Provider as StyletronProvider } from 'styletron-react';
import { List as EpoList } from '../../';
import { ListItemLabel, MenuAdapter, ARTWORK_SIZES } from 'baseui/list';
import { engine } from '../../../../../.storybook/StyletronEngine';
import { Icon } from '../../../Icon';

export default {
	title: 'List',
};

const ITEMS = Array.from({ length: 10 }, () => ({
	title: 'Jane Smith',
	subtitle: 'Senior Engineering Manager',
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
	<StyletronProvider value={engine}>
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
	</StyletronProvider>
));
