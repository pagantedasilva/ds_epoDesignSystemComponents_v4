import React from 'react';

export function InnerTabComponentA(props: { id: string }) {
	return (
		<div>
			Component AAA
			<pre>{JSON.stringify(props, null, 2)}</pre>
		</div>
	);
}
