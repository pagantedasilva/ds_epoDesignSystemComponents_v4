import React, { useState, useEffect } from 'react';
import { DropdownPanel } from '../';
import { Button } from '../../button';

export const Demo = () => {
	const [expanded, setExpanded] = useState(false);

	const handleClick = (_e: Event) => {
		setExpanded(!expanded);
	};

	return (
		<div>
			<Button onClick={(e: Event) => handleClick(e)}>Trigger element</Button>
			<div style={{ width: '400px', marginTop: '25px' }}>
				<DropdownPanel expanded={expanded} cover>
					Panel content
				</DropdownPanel>
			</div>
		</div>
	);
};
