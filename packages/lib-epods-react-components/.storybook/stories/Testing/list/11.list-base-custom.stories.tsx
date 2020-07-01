import React from 'react';
import { storiesOf } from '@storybook/react';
import { Provider as StyletronProvider } from 'styletron-react';
import { List as EpoList } from '../../../../src/components/list/index';
import { ChevronRight, Search } from 'baseui/icon';
import { StatefulMenu } from 'baseui/menu';
import { ListItemLabel, MenuAdapter, ARTWORK_SIZES } from 'baseui/list';
import { Item as EpoItem } from '../../../../src/components/item/index';
// import { select } from '@storybook/addon-knobs';

import { engine } from '../../0-Welcome.stories';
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

storiesOf('List', module).add('List base custom', () => (
	<StyletronProvider value={engine}>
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
