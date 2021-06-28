import React from 'react';
import useFlexLayout from './utils/hooks/useFlexLayout';

export function TabManager() {
	const [id, setId] = React.useState('');
	const { addTab } = useFlexLayout();

	return (
		<form
			onSubmit={event => {
				event.preventDefault();
				addTab({ component: 'detailView', name: `Tab-${id}`, id, props: { id } });
				setId('');
			}}
		>
			<input type="text" value={id} onChange={event => setId(event.target.value)} />
			<button type="submit">Add Tab</button>
		</form>
	);
};
