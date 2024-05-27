import React, { useState, useRef, useEffect } from 'react';
import { Menu, MenuItem } from './DropdownMenuNew';
import { Button } from '../../Button';

const DsButton = () => {
	return <Button iconBefore="mode_edit" iconAfter="keyboard_arrow_down" size="default" aria-label="Edit" />;
};

export const DropdownMenu = (props: any) => {
	const { items, label } = props;

	return (
		<Menu label={<DsButton />}>
			<SubMenu items={items} />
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
						<Menu label={item.label} icon={item.icon}>
							<SubMenu items={item.subList} />
						</Menu>
					);
				} else {
					return <MenuItem label={item.label} icon={item.icon} />;
				}
			})}
		</>
	);
};
