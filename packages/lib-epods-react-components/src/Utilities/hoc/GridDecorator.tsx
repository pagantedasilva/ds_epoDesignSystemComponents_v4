import React from 'react';

export const GridDecorator = (rowElementCount: number = 3) => (Story: any) => (
	<div
		style={{
			display: 'grid',
			gap: '1rem',
			gridTemplateColumns: `repeat(${rowElementCount}, max-content)`,
			alignItems: 'center',
		}}
	>
		<Story />
	</div>
);
