import React, { useState, useRef, useEffect } from 'react';
import { Menu, MenuItem } from './DropdownMenuNew';
export const DropdownMenu = (props: any) => {
	const { items, buttonComponent, onClick } = props;

	return (
		<Menu label={buttonComponent}>
			<SubMenu items={items} onClick={onClick} />
		</Menu>
	);
};

const SubMenu = (props: any) => {
	const { items, onClick } = props;

	return (
		<>
			{items.map((item, index) => {
				if (item.subList) {
					return (
						<Menu label={item.label} icon={item.icon}>
							<SubMenu items={item.subList} />
						</Menu>
					);
				} else {
					return <MenuItem label={item.label} icon={item.icon} onClick={onClick} item={item} />;
				}
			})}
		</>
	);
};
