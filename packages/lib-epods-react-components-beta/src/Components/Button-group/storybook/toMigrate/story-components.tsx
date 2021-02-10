import React, { useState, useEffect } from 'react';

import { ButtonGroup } from '../';
import { Button } from '../../..';

export const Demo = () => {
	const [selected, setSelected] = React.useState();
	return (
		<ButtonGroup
			mode={'radio'}
			selected={selected}
			onClick={(_event: any, index: number) => {
				setSelected(index as any);
				console.log(index as any, index);
			}}
		>
			<Button iconBefore="edit"></Button>
			<Button iconBefore="search"></Button>
			<Button iconBefore="chat"></Button>
		</ButtonGroup>
	);
};

export const Demo2 = () => {
	const [selected, setSelected] = React.useState([0, 1]);
	return (
		<ButtonGroup
			mode="checkbox"
			selected={selected}
			onClick={(_event: any, index: number) => {
				if (!selected.includes(index)) {
					setSelected([...selected, index]);
				} else {
					setSelected(selected.filter(value => value !== index));
				}
			}}
		>
			<Button>Label</Button>
			<Button>Label</Button>
			<Button>Label</Button>
		</ButtonGroup>
	);
};
