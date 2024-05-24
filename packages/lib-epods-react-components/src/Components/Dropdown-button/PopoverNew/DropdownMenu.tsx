import React, { useState, useRef, useEffect } from 'react';
import { Menu, MenuItem } from './DropdownMenuNew';

export const DropdownMenu = (props: any) => {
	const { items, label } = props;

	return (
		<Menu label={label}>
			<SubMenu items={items} />;
		</Menu>
	);
};

const SubMenu = (props: any) => {
	const { items } = props;

	return (
		<>
			{items.map((item, index) => {
				if (item.subList) {
					return (
						<Menu label={item.label}>
							<SubMenu items={item.subList} />;
						</Menu>
					);
				} else {
					return <MenuItem label={item.label} />;
				}
			})}
		</>
	);
};
