import React from 'react';

export function InnerTabComponentB(props: { id: string }) {
	return (
		<div>
			Component BBB
			<pre>{JSON.stringify(props, null, 2)}</pre>
		</div>
	);
}
