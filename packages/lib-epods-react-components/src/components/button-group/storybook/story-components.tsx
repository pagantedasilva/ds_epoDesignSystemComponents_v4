import React, { useState, useEffect } from 'react';

import { ButtonGroup } from '../';
import { Button } from '../../..';

export const Demo = () => {
	const [selected, setSelected] = React.useState();
	return (
		<ButtonGroup
				mode={'radio'}
				selected={selected}
				onClick={(_event:any, index:number) => {
					setSelected(index as any);
					console.log(index as any,index)
				}}
			>
			<Button>Label</Button>
			<Button>Label</Button>
			<Button>Label</Button>
		</ButtonGroup>
	);
};
