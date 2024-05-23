import React from 'react';

import { DropdownButton } from '..';
import { TItem } from '../types';
import { List as StatefulMenu } from '../../List';
import { MIcon } from '../../Icon';
import { NestedMenusNew } from '../PopoverNew/NestedMenusNew';

export default {
	title: 'Basics/DropdownButton/Patterns/Custom list popover',
	component: DropdownButton,
	argTypes: {
		theme: { table: { category: 'Theme and layout' } },
		styleListContainer: { table: { category: 'Theme and layout' } },
		icon: { table: { category: 'Theme and layout' } },
		popoverPlacement: { table: { category: 'Theme and layout' } },
		items: { table: { category: 'Content' } },
		children: { table: { category: 'Content' } },
		multiselect: { table: { category: 'Content' } },
		disabled: { table: { category: 'Theme and layout' } },
		onItemSelect: { table: { category: 'Events' }, action: 'onItemSelect' },
	},
	parameters: {
		docs: {
			source: {
				type: 'code', // It shows all code of story not only the button definition
			},
			description: {
				component: '',
			},
		},
	},
};

export const CustomListOptions = () => {
	return (
		<>
			<p>TODO: Description</p>
			<DropdownButton
				aria-label="edit"
				icon="mode_edit"
				onItemSelect={(item: any) => {
					console.log(`${item.item.label} selected`);
				}}
				styleListContainer={{
					width: '300px',
				}}
				// overrides={overridesSample}
				nestedComponent={<NestedMenusNew items={generateNestedList(3, 40, exampleContentGenerator)} />}
			/>
			<NestedMenusNew items={generateNestedList(3, 40, exampleContentGenerator)} />
		</>
	);
};

const generateNestedList = (depth, numItems, contentGenerator) => {
	const generateItem = level => {
		if (level > depth) return null;

		return Array.from({ length: numItems }, (_, index) => {
			const content = contentGenerator(level, index);
			return {
				icon: content.icon,
				label: content.label,
				custom: { subLabel: content.subLabel },
				subList: level < depth ? generateItem(level + 1) : undefined,
			};
		});
	};

	return generateItem(1);
};

const exampleContentGenerator = (level, index) => ({
	icon: level % 2 === 0 ? 'folder' : 'description',
	label: `Level ${level} Item ${index + 1}`,
	subLabel: `Level ${level} SubLabel ${index + 1}`,
});
