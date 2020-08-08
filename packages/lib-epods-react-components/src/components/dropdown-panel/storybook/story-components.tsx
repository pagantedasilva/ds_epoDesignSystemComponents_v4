import React, { useState, useEffect } from 'react';
import { DecoupledPanel } from '../';
import { Button } from '../../button';

export const Demo = () => {
	const [expanded, setExpanded] = useState(false);

	const handleClick = (_e: Event) => {
		setExpanded(!expanded);
	};

	return (
		<div>
			<Button onclick={(e: Event) => handleClick(e)}>Trigger element</Button>
			<div style={{ width: '400px', marginTop: '25px' }}>
				<DecoupledPanel expanded={expanded}>Panel content</DecoupledPanel>
			</div>
		</div>
	);
};
