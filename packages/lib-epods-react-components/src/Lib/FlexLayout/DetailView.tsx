import React from 'react';

export function DetailView(props: { id: string }) {
	return (
		<div>
			Detail View Component
			<pre>{JSON.stringify(props, null, 2)}</pre>
		</div>
	);
}
