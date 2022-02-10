import React, { useState, useEffect } from 'react';

import { Toolbar } from '../../';
import { Button } from '../../../Button';
import { ButtonGroup } from '../../../Button-group';

export const Demo = () => {
	const [selected, setSelected] = React.useState();
	return (
		<Toolbar>
			<ButtonGroup
				mode={'radio'}
				selected={selected}
				onClick={(_event: any, index: number) => {
					setSelected(index as any);
					//console.log(index as any, index);
				}}
			>
				<Button iconBefore="mode_edit"></Button>
				<Button iconBefore="search"></Button>
				<Button iconBefore="chat"></Button>
			</ButtonGroup>
		</Toolbar>
	);
};

export const Demo2 = () => {
	const [selected, setSelected] = React.useState([0, 1]);
	return (
		<Toolbar>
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
		</Toolbar>
	);
};
