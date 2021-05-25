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

	function addBarTab() {
		if (getChildren().length < 2) {
			model.doAction(
				Actions.addNode(
					{
						type: 'tab',
						name: 'Bar Tab',
						component: 'bar',
						id: 'bar',
					},
					'fooSet',
					DockLocation.RIGHT,
					-1,
				),
			);
		}
	}

	function removeBarTab() {
		model.doAction(Actions.deleteTab('bar'));
	}

	return (
		<div>
			<span style={{ color: 'var(--epods--color-black)' }}>Toolbar:</span>
			<ButtonGroup>
				<Button onClick={addBarTab}>Add bar tab</Button>
				<Button onClick={removeBarTab}>Remove bar tab</Button>
			</ButtonGroup>
		</div>
	);
}
