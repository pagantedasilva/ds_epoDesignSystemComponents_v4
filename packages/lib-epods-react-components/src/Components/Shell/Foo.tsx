import React, { useState } from 'react';
import { Button } from '../Button';
import { LayoutContainer } from './styles';

type FooProps = {
	count: number;
	incrementor: Function;
};

export default function Foo({ count, incrementor }: FooProps) {
	const [internalCount, setInternalCount] = useState(0);

	const internalIncrementor = () => {
		setInternalCount(state => state + 1);
	};
	return (
		<LayoutContainer>
			<div>
				Global count: <b>{count}</b>
			</div>
			<Button onClick={() => incrementor()}>Global increment</Button>
			<p>
				<em>The state of this counter is still available when this tab is floated and docked</em>
			</p>
			<hr />
			<div>
				Internal count: <b>{internalCount}</b>
			</div>
			<Button onClick={internalIncrementor}>Internal increment</Button>
			<p>
				<em>The state of this counter is lost when this tab is floated and docked</em>
			</p>
		</LayoutContainer>
	);
}
