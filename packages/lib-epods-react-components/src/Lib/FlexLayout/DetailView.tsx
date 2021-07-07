import React from 'react';

export function DetailView(props: { id: string }) {
	return (
		<div>
			Detial View
			<pre>{JSON.stringify(props, null, 2)}</pre>
		</div>
	);
}
