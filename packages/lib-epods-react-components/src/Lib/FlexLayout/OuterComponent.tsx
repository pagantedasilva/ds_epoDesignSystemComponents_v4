import React from 'react';
import { Button } from '../../Components/Button';
import useFlexLayout from './utils/hooks/useFlexLayout';

export const OuterComponent: React.FC = () => {
	const { addTab } = useFlexLayout();

	return (
		<div>
			<Button
				theme="primary"
				iconBefore="create"
				className="h-100 px-l border-0 rounded"
				onClick={() => {
					console.log('Header btn clicked');
					addTab({ component: 'detailView', name: `Tab-BTNTest`, id: 'test', props: {} });
				}}
			>
				Test btn
			</Button>
		</div>
	);
};
