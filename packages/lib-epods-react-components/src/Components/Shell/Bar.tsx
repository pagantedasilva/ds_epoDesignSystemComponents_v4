import React from 'react';
import { Button } from '../Button';
import { LayoutContainer } from './styles';

type FooProps = {
	count: number;
	incrementor: Function;
};

export default function Foo({ count, incrementor }: FooProps) {
	return (
		<LayoutContainer>
			<div>
				Count: <b>{count}</b>
			</div>
			<Button onClick={() => incrementor()}>Increment</Button>
		</LayoutContainer>
	);
}
