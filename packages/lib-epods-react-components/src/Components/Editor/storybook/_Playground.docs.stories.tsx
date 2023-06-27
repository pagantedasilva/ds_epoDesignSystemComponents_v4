import React, { useState } from 'react';
import { Button } from '../../Button';
import { dataSC } from '../../Plugins/MockData';
import { Editor } from '../index';
import { StandardClauses } from '../../Plugins/index';
export default {
	title: 'Forms/Editor',
	component: Editor,
};

export const PlaygroundLite = () => {
	return <Editor data="test initial data" onReady={e => console.log(e)}></Editor>;
};

export const StandardClausesExample = () => {
	const [isOpen, setIsOpen] = useState(false);

	const handleClose = () => {
		setIsOpen(false);
	};
	const handleSave = e => {
		console.log(e);
	};

	return (
		<div>
			<Button onClick={() => setIsOpen(true)}>Open standard clauses</Button>
			<StandardClauses
				openModal={isOpen}
				standardCauses={dataSC}
				handleClose={handleClose}
				handleSave={handleSave}
			/>
		</div>
	);
};
