import React from 'react';
import { storiesOf } from '@storybook/react';
import { Provider as StyletronProvider } from 'styletron-react';
import { List as EpoList } from '../index';
import { Search } from 'baseui/icon';
import { ListItemLabel, MenuAdapter, ARTWORK_SIZES } from 'baseui/list';

import { engine } from './01.list-base.stories';
import { EpoIcon } from 'components/icon/index';
import { Button } from 'components/button/index';

export default {
	title: 'List',
};

const ITEMS = Array.from({ length: 10 }, () => ({
	title: 'Jane Smith',
	subtitle: 'Senior Engineering Manager',
	icon: Search,
}));

storiesOf('Experimental/List/Examples', module).add('List base custom', () => (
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
										artwork={() => <EpoIcon icon="check" />}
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
	</StyletronProvider>
));
