import { Search } from 'baseui/icon';
import { ListItemLabel, MenuAdapter } from 'baseui/list';
import { NestedMenus, StatefulMenu } from "baseui/menu";
import React from 'react';
import { List } from '../';
import { Button } from '../../Button';
import { MIcon } from '../../Icon';
import { treeReducer } from "../../Treeview/TreeView/reducer";
import { TItem } from "../types";

export default {
	title: 'Information/List',
	component: List,
	argTypes: {},
	parameters: {
		docs: {
			source: {
				// type: 'code' // It shows all code of story not only the button definition
			},
			description: {
				component: '',
			},
		},
	},
};

export const ListBase = () => {
	return (
		<>
			<List
				items={[{ label: 'Item One' },
					{ label: 'Item Two' },
					{ label: 'Item Three' },
					{ label: 'Item Four' },
				]}
			/>
		</>
	);
};

export const ListWithIcons = () => {
	return (
			<List
				styleListContainer={{
					width: '300px'
				}}
				onItemSelect={(item: any) => console.log('selected item', item)}
				items={[{ label: 'Item One', icon: "create" },
					{ label: 'Item Two', icon: 'search' },
					{ label: 'Item Three' },
					{ label: 'Item Four' },
				]}
			/>
	);
};

export const ListWithCheckboxes = () => {
	const initialState = [
		{ id: 1, label: 'Item One', checked: true },
		{ id: 2, label: 'Item Two', checked: true },
		{ id: 3, label: 'Item Three', checked: false },
		{ id: 4, label: 'Item Four', checked: true },
	];

	const [items, setItems] = React.useState<TItem>(initialState);

	return (
			<List
				styleListContainer={{
					width: '300px'
				}}
				onItemSelect={(data: any) => {
					const { item } = data;

					const newArrayState = items.map((localItem) => {
						if (localItem.id !== item.id) {
							return localItem;
						}

						return {
							...localItem,
							checked: !item.checked
						}
					});

					setItems(newArrayState);
				}}
				items={items}
				multiselect
			/>
	);
};

const RenderChildComponents = ({items: itemsParameter}:{items: any}) =>
	<StatefulMenu
		size="compact"
		items={itemsParameter}
		overrides={{
			List: {
				style: {
					width: '300px'
				}
			},
			Option: {
				props: {
					getChildMenu: (item: any) => {
						return item.sublist ? <RenderChildComponents items={item.sublist} /> : null;
					}
				}
			}
		}}
	/>

export const NestedLists = () => {
	const THIRD_CHILD = [
		{ label: 'You have to update the style' },
		{ label: '..and then the overrides props' },
		{ label: 'with a custom component' }
	];

	const SECOND_CHILD = [
		{ label: 'You have to update the style' },
		{ label: '..and then the overrides props', sublist: THIRD_CHILD },
		{ label: 'with a custom component' }
	];

	const FIRST_CHILD = [
		{ label: 'You have to update the style', sublist: SECOND_CHILD },
		{ label: '..and then the overrides props' },
		{ label: 'with a custom component' }
	];

	const items = [
		{ label: 'Nested item One', sublist: FIRST_CHILD },
		{ label: 'Nested item Two', sublist: SECOND_CHILD },
		{ label: 'Nested item Three', sublist: THIRD_CHILD },
		{ label: 'Nested item Four' },
	];

	return (
			<List
				onItemSelect={({ item }: {item: any}) => {
					console.log(`${item.label} selected`);
				}}
				items={items}
				styleListContainer={{
					width: '300px'
				}}
				// overrides={{
				// 	List: {
				// 		style: {
				// 			width: '300px'
				// 		}
				// 	},
				// 	Option: {
				// 		props: {
				// 			getChildMenu: (item: any) => {
				// 				return item.sublist ? <RenderChildComponents items={item.sublist} /> : null;
				// 			}
				// 		}
				// 	}
				// }}
			/>
	);
};

// const ITEMS = {
// 	__ungrouped: [{ id: 'Black', color: '#000000' }],
// 	Blueish: [
// 		{ id: 'AliceBlue', color: '#F0F8FF' },
// 		{ id: 'Aqua', color: '#00FFFF' },
// 		{ id: 'Aquamarine', color: '#7FFFD4' },
// 	],
// 	Whiteish: [
// 		{ id: 'AntiqueWhite', color: '#FAEBD7' },
// 		{ id: 'Azure', color: '#F0FFFF' },
// 		{ id: 'Beige', color: '#F5F5DC' },
// 	],
// };

// export const ListGrouped = () => {
// 	return (
// 		<>
// 			<h1 style={{ color: 'red' }}>(NOT READY FOR USING)</h1>
// 			<List
// 				items={ITEMS}
// 				onItemSelect={({ item }: any) => console.log(item)}
// 				overrides={{
// 					List: {
// 						style: {
// 							width: '200px',
// 						},
// 					},
// 					Option: {
// 						props: {
// 							getItemLabel: (item: any) => item.id,
// 						},
// 					},
// 				}}
// 			/>
// 		</>
// 	);
// };
//
// const SSR = 'Rendered ->';
// const SERVER = 'Server ->';
// const FILE = [{ label: SERVER }, { label: 'Side' }, { label: 'Up' }, { label: SSR }];
// const SERVER_SUB_MENU = [
// 	{ label: 'DKR130' },
// 	{ label: 'GKE135' },
// 	{ label: 'FPF009' },
// 	{ label: 'GKP399' },
// 	{ label: 'GPO123' },
// 	{ label: 'KKC453' },
// 	{ label: 'ZPS118' },
// ];
// const SSR_SUB_MENU = [
// 	{ label: 'Rendered' },
// 	{ label: 'SSR' },
// 	{ label: '(check source!)' },
// 	{ label: 'And' },
// 	{ label: 'When' },
// 	{ label: 'Closed' },
// ];
//
// export const ListNested = () => {
// 	return (
// 		<>
// 			<h1 style={{ color: 'red' }}>(NOT READY FOR USING)</h1>
// 			<NestedMenus>
// 				<List
// 					items={FILE}
// 					renderAll
// 					overrides={{
// 						List: { style: { width: '350px', overflow: 'auto' } },
// 						Option: {
// 							props: {
// 								getChildMenu: (item: { label: string }) => {
// 									if (item.label === SSR) {
// 										return (
// 											<List
// 												items={SSR_SUB_MENU}
// 												overrides={{
// 													List: { style: { width: '200px' } },
// 													//Option: { props: { size: 'compact' } },
// 												}}
// 											/>
// 										);
// 									}
// 									if (item.label === SERVER) {
// 										return (
// 											<List
// 												items={SERVER_SUB_MENU}
// 												overrides={{
// 													List: { style: { width: '200px' } },
// 													//Option: { props: { size: 'compact' } },
// 												}}
// 											/>
// 										);
// 									}
// 									return undefined;
// 								},
// 							},
// 						},
// 					}}
// 				/>
// 			</NestedMenus>
// 		</>
// 	);
// };
//
// const ITEMS2 = Array.from({ length: 10 }, () => ({
// 	title: 'Jane Smith',
// 	subtitle: 'Senior Engineering Manager',
// 	icon: <MIcon icon="search"></MIcon>,
// 	name: 'search',
// 	label: 'Dosier search',
// 	tooltip: 'Dosier search',
// 	url: 'javascript:void(0)',
// 	action: () => alert('Dosier Search'),
// }));
//
// export const ListCustomSidebar = () => {
// 	return (
// 		<>
// 			<h1 style={{ color: 'red' }}>(NOT READY FOR USING)</h1>
// 			<List
// 				items={ITEMS2}
// 				onItemSelect={() => console.log('select')}
// 				overrides={{
// 					List: {
// 						style: {
// 							height: '300px',
// 							width: '450px',
// 						},
// 					},
// 					Option: {
// 						props: {
// 							overrides: {
// 								ListItem: {
// 									component: React.forwardRef((props: any, ref) => (
// 										<MenuAdapter
// 											{...props}
// 											ref={ref}
// 											artwork={() => props.item.icon}
// 											artworkSize={'SMALL'}
// 										>
// 											<ListItemLabel>{props.item.title}</ListItemLabel>
// 										</MenuAdapter>
// 									)),
// 								},
// 							},
// 						},
// 					},
// 				}}
// 			/>
// 		</>
// 	);
// };
//
// const ITEMS3 = Array.from({ length: 10 }, () => ({
// 	title: 'toMigrate/Jane Smith',
// 	subtitle: 'toMigrate/Senior Engineering Manager',
// 	icon: Search,
// }));
//
// export const ListCustomBase = () => {
// 	return (
// 		<>
// 			<h1 style={{ color: 'red' }}>(NOT READY FOR USING)</h1>
// 			<List
// 				items={ITEMS3}
// 				onItemSelect={() => console.log('select')}
// 				overrides={{
// 					List: {
// 						style: {
// 							height: '300px',
// 							width: '450px',
// 						},
// 					},
// 					Option: {
// 						props: {
// 							overrides: {
// 								ListItem: {
// 									component: React.forwardRef((props: any, ref) => (
// 										<MenuAdapter
// 											{...props}
// 											ref={ref}
// 											artwork={() => <MIcon icon="check" />}
// 											artworkSize={'SMALL'}
// 											endEnhancer={() => (
// 												<React.Fragment>
// 													<Button iconBefore="check" theme="secondary"></Button>
// 													<Button iconBefore="search" theme="secondary"></Button>
// 												</React.Fragment>
// 											)}
// 										>
// 											<ListItemLabel description={props.item.subtitle}>
// 												{props.item.title}
// 											</ListItemLabel>
//
// 											{/* <EpoItem
// 											// transparent
// 											artwork={props.item.icon}
// 											artworkSize={ARTWORK_SIZES.LARGE}
// 											endEnhancer={() => (
// 												<React.Fragment>
// 													<Button iconBefore="check" theme="secondary"></Button>
// 													<Button iconBefore="search" theme="secondary"></Button>
// 												</React.Fragment>
// 											)}
// 										>
// 											Label
// 											<br />
// 											<small>description</small>
// 										</EpoItem>  */}
// 										</MenuAdapter>
// 									)),
// 								},
// 							},
// 						},
// 					},
// 				}}
// 			/>
// 		</>
// 	);
// };
