import React, { useState } from 'react';
import { Editor } from './lib/Components/Editor';
import { StandardClausesDialog } from '../../Plugins/StandardClauses/StandardClausesDialog';
import { Button } from 'baseui/button';
import { dataSC } from '../../Plugins/MockData';

export default {
	title: 'Forms/Editor',
	component: Editor,
};

export const PlaygroundLite = () => {
	return <Editor></Editor>;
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
			<StandardClausesDialog
				openModal={isOpen}
				standardCauses={dataSC}
				handleClose={handleClose}
				handleSave={handleSave}
			/>
		</div>
	);
};
