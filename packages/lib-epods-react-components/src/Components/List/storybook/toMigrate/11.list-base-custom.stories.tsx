import React from 'react';
import { storiesOf } from '@storybook/react';

import { List as EpoList } from '../../';
import { Search } from 'baseui/icon';
import { ListItemLabel, MenuAdapter, ARTWORK_SIZES } from 'baseui/list';

import { Icon } from '../../../Icon';
import { Button } from '../../../Button';

export default {
	title: 'toMigrate/List',
};

const ITEMS = Array.from({ length: 10 }, () => ({
	title: 'toMigrate/Jane Smith',
	subtitle: 'toMigrate/Senior Engineering Manager',
	icon: Search,
}));

storiesOf('Experimental/List', module).add('List base custom', () => (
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
										artwork={() => <Icon icon="check" />}
										artworkSize={ARTWORK_SIZES.SMALL}
										endEnhancer={() => (
											<React.Fragment>
												<Button iconBefore="check" theme="secondary"></Button>
												<Button iconBefore="search" theme="secondary"></Button>
											</React.Fragment>
										)}
									>
										<ListItemLabel description={props.item.subtitle}>
											{props.item.title}
										</ListItemLabel>

										{/* <EpoItem
											// transparent
											artwork={props.item.icon}
											artworkSize={ARTWORK_SIZES.LARGE}
											endEnhancer={() => (
												<React.Fragment>
													<Button iconBefore="check" theme="secondary"></Button>
													<Button iconBefore="search" theme="secondary"></Button>
												</React.Fragment>
											)}
										>
											Label
											<br />
											<small>description</small>
										</EpoItem>  */}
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
