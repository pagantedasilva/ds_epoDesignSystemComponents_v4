import React from 'react';
import { nanoid } from 'nanoid';
import { Button } from '../../Components/Button';
import { LayoutContainer } from './styles';
import useFlexLayout from './utils/hooks/useFlexLayout';
import { TabType } from './types';

export const OuterComponent: React.FC = () => {
	const [tabsList, setTabsList] = React.useState<TabType[]>([]);
	const { addTab, deleteTab, getTabs, addTabSet } = useFlexLayout();

	const onGetTabsList = () => {
		const tabsList = getTabs();
		setTabsList(tabsList);
	};

	return (
		<LayoutContainer>
			<Button
				theme="primary"
				iconBefore="create"
				className="h-40 px-m mr-m border-0 rounded"
				onClick={() => {
					const id = nanoid();
					addTab({ component: 'detailView', name: `${id}`, id, props: { name: `${id}` } });
					onGetTabsList();
				}}
			>
				Create tab
			</Button>
			<Button
				theme="primary"
				iconBefore="create"
				className="h-40 px-m mr-m border-0 rounded"
				onClick={() => {
					const id = nanoid();
					addTabSet({ component: 'detailView', name: `${id}`, id, props: { name: `${id}` } });
					// onGetTabsList();
				}}
			>
				Create tabset
			</Button>
			<ul className="m-m">
				{tabsList.map(item => (
					<li className="m-m d-flex justify-content-between">
						{item.id}
						<Button
							theme="primary"
							iconBefore="create"
							className="h-40 px-m border-0 rounded"
							onClick={() => {
								deleteTab(item.id);
								onGetTabsList();
							}}
						>
							Delete tab
						</Button>
					</li>
				))}
			</ul>
		</LayoutContainer>
	);
};
