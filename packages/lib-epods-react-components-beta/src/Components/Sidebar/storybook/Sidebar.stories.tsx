import React from 'react';
import {
	CustomSidebar as Sidebar,
	Props as SidebarProps,
	SidebarItem,
	SidebarGroup } from '../view-rewrite';

export default {
	title: 'Foo',
  parameters: {
    docs: {
      source: {
        type: 'code' // It shows all code of story not only the button definition
      },
      description: {
        component: `
Documentation about grid goes here.

## Can have headings

and also... lists.

- like this item
- or this <code>piece of code</code>.
        `
      }
    }
  }
};

const GROUP_WITH_ACTIVE_ITEM = [
	{
		icon: 'account_balance',
		href: '#',
		children: 'Menu item'
	},
	{
		icon: 'account_balance',
		href: '#',
		children: 'Medium menu item',
		isActive: true
	},
	{
		icon: 'account_balance',
		href: '#',
		children: 'This is a long menu item'
	},
	{
		icon: 'account_balance',
		href: '#',
		children: 'This is a very very long menu item, This is a very very long menu item'
	}
];
const ANOTHER_GROUP = GROUP_WITH_ACTIVE_ITEM.map(i => ({ ...i, isActive: false  }));


export const OnlyTopLinks = () => (
	<Sidebar>
		<SidebarGroup aria-label='Actions'>
			<SidebarItem icon='account_balance' href="#">Menu Item</SidebarItem>
			<SidebarItem icon='account_balance' href="#" isActive>Medium menu item</SidebarItem>
			<SidebarItem icon='account_balance' href="#">This is a long menu item</SidebarItem>
			<SidebarItem icon='account_balance' href="#">This is a very very long menu item, This is a very very long menu item</SidebarItem>
		</SidebarGroup>
	</Sidebar>
);

export const OnlyBottomLinks = () => (
	<Sidebar
		bottomGroup={
			<SidebarGroup aria-label='Actions'>
				<SidebarItem icon='account_balance' href="#">Menu Item</SidebarItem>
				<SidebarItem icon='account_balance' href="#">Medium menu item</SidebarItem>
				<SidebarItem icon='account_balance' href="#">This is a long menu item</SidebarItem>
				<SidebarItem icon='account_balance' href="#">This is a very very long menu item, This is a very very long menu item</SidebarItem>
			</SidebarGroup>
		} />
);

export const TopAndBottomLinks = () => (
	<Sidebar
		bottomGroup={
			<SidebarGroup aria-label='Actions'>
				<SidebarItem icon='account_balance' href="#">Menu Item</SidebarItem>
				<SidebarItem icon='account_balance' href="#">Medium menu item</SidebarItem>
				<SidebarItem icon='account_balance' href="#">This is a long menu item</SidebarItem>
				<SidebarItem icon='account_balance' href="#">This is a very very long menu item, This is a very very long menu item</SidebarItem>
			</SidebarGroup>
		}>
			<SidebarGroup aria-label='Primary'>
				<SidebarItem icon='account_balance' href="#">Menu Item</SidebarItem>
				<SidebarItem icon='account_balance' href="#" isActive>Medium menu item</SidebarItem>
				<SidebarItem icon='account_balance' href="#">This is a long menu item</SidebarItem>
				<SidebarItem icon='account_balance' href="#">This is a very very long menu item, This is a very very long menu item</SidebarItem>
			</SidebarGroup>
		</Sidebar>
);

export const MultipleTopAndBottomLinks = () => (
	<Sidebar
		bottomGroup={
			<SidebarGroup aria-label='Actions'>
				<SidebarItem icon='account_balance' href="#">Menu Item</SidebarItem>
				<SidebarItem icon='account_balance' href="#">Medium menu item</SidebarItem>
				<SidebarItem icon='account_balance' href="#">This is a long menu item</SidebarItem>
				<SidebarItem icon='account_balance' href="#">This is a very very long menu item, This is a very very long menu item</SidebarItem>
			</SidebarGroup>
		}>
			<SidebarGroup aria-label='Primary'>
				<SidebarItem icon='account_balance' href="#">Menu Item</SidebarItem>
				<SidebarItem icon='account_balance' href="#" isActive>Medium menu item</SidebarItem>
				<SidebarItem icon='account_balance' href="#">This is a long menu item</SidebarItem>
				<SidebarItem icon='account_balance' href="#">This is a very very long menu item, This is a very very long menu item</SidebarItem>
			</SidebarGroup>
			<SidebarGroup aria-label='Secondary'>
				<SidebarItem icon='account_balance' href="#">Menu Item</SidebarItem>
				<SidebarItem icon='account_balance' href="#">Medium menu item</SidebarItem>
				<SidebarItem icon='account_balance' href="#">This is a long menu item</SidebarItem>
				<SidebarItem icon='account_balance' href="#">This is a very very long menu item, This is a very very long menu item</SidebarItem>
			</SidebarGroup>
		</Sidebar>
);



// export const LinksAndButtons = () => (
// 	<Sidebar 
// 		groups={[
// 			[
// 				{
// 					icon: 'account_balance',
// 					href: '#',
// 					children: `I'm an anchor`
// 				},
// 				{
// 					icon: 'account_balance',
// 					href: '#',
// 					children: `I'm an ative anchor`,
// 					isActive: true,
// 				},
// 				{
// 					as: 'button',
// 					icon: 'account_balance',
// 					onClick: () => alert('button was clicked'),
// 					children: `I'm a button (click me)`,
// 				},
// 			]
// 		]}
// 	/>
// );

// export const WithBottomLinks = () => (
// 	<Sidebar 
// 		groups={[GROUP_WITH_ACTIVE_ITEM]}
// 		bottomGroup={ANOTHER_GROUP}
// 		aria-label='Custom Sidebar'
// 	/>
// );

// export const WithLotsOfGroups = () => (
// 	<Sidebar 
// 		groups={[GROUP_WITH_ACTIVE_ITEM, ...new Array(2).fill(ANOTHER_GROUP)]}
// 		bottomGroup={ANOTHER_GROUP}
// 	/>
// );

// export const WithReactRouter =  () => {
// 	// This component simulates the React Router's <Link />
// 	function FakeLink({ to, ...rest }: { to: string } & React.ComponentProps<'span'>) {
// 		return (
// 			<span data-to={to} {...rest} />
// 		);
// 	}

// 	return (
// 		<Sidebar>
// 			<SidebarGroup>
// 				<SidebarItem icon='account_balance' as={FakeLink} to={'/asd'}>Menu Item</SidebarItem>
// 				<SidebarItem icon='account_balance' href="#" isActive>Medium menu item</SidebarItem>
// 				<SidebarItem icon='account_balance' href="#">This is a long menu item</SidebarItem>
// 				<SidebarItem icon='account_balance' href="#">This is a very very long menu item, This is a very very long menu item</SidebarItem>
// 			</SidebarGroup>
// 		</Sidebar>
// 	)
// }