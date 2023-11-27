import React from 'react';
import { nanoid } from 'nanoid';
import useFlexLayout from './utils/hooks/useFlexLayout';

export function TabManager() {
	const { addTab } = useFlexLayout();
	const id = nanoid();

	return (
		<form
			onSubmit={event => {
				event.preventDefault();
				addTab({ component: 'detailView', name: `Tab-${id}`, id, props: { id } });
			}}
		>
			<button type="submit">Add Tab</button>
		</form>
	);
}