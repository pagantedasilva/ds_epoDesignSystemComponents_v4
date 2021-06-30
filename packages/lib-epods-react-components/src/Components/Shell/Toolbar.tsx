import React from 'react';
import { Actions, DockLocation, Model } from 'flexlayout-react';
import { ButtonGroup } from '../Button-group';
import { Button } from '../Button';

type ToolbarProps = {
	model: Model;
};
export default function Toolbar({ model }: ToolbarProps) {
	function getChildren() {
		return model.toJson().layout.children;
	}

	function addTabTwo() {
		if (getChildren().length < 2) {
			model.doAction(
				Actions.addNode(
					{
						type: 'tab',
						id: 'tabTwo',
						name: 'Tab Two',
						component: 'tabTwo',
					},
					'panelOneTabset',
					DockLocation.RIGHT,
					-1,
				),
			);
		}
	}

	function removeTabTwo() {
		model.doAction(Actions.deleteTab('tabTwo'));
	}

	return (
		<>
			<span style={{ color: 'var(--epods--color-black)' }}>Toolbar:</span>
			<ButtonGroup theme="toggle">
				<Button onClick={addTabTwo}>Add tab Two</Button>
				<Button onClick={removeTabTwo}>Remove tab Two</Button>
			</ButtonGroup>
		</>
	);
}
