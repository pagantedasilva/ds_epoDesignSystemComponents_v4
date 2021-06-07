import { TabNode } from 'flexlayout-react';
import React, { useState } from 'react';
import { Button } from '../Button';
import { LayoutContainer, BoldText, ItalicText } from './styles';

type TabOneProps = {
	count: number;
	incrementor: Function;
	node: TabNode;
};

export default function TabOne({ count, incrementor, node }: TabOneProps) {
	const [internalCount, setInternalCount] = useState(0);

	const internalIncrementor = () => {
		setInternalCount(state => state + 1);
	};
	return (
		<LayoutContainer>
			<div>
				<div>Component name: {node.getName()} </div>
				Global count: <BoldText>{count}</BoldText>
			</div>
			<Button onClick={() => incrementor()}>Global increment</Button>
			<p>
				<ItalicText>
					The state of this counter is still available when this tab is floated and docked
				</ItalicText>
			</p>

			<div>
				Internal count: <BoldText>{internalCount}</BoldText>
			</div>
			<Button onClick={internalIncrementor}>Internal increment</Button>
			<p>
				<ItalicText>The state of this counter is lost when this tab is floated and docked</ItalicText>
			</p>
		</LayoutContainer>
	);
}
