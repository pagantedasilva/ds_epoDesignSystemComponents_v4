import React, { useEffect, useState, ReactNode } from 'react';
import * as meta from '../../meta-data.json';
import { AppCard } from './AppCard';
import { MultipleContainers } from './components/MultipleContainers';
import { rectSortingStrategy } from '@dnd-kit/sortable';
import { ISmartProps } from './types';
import { ProjectData } from '../Header-next/types';

export const View = (props: ISmartProps) => {
	const [projects, setProjects] = useState<ReactNode[]>([]);
	const defProjects = props.userData?.allProjects ?? [];
	const highlightedProjects = props.userData?.highlightedProjects ?? [];
	const allProjects = defProjects.concat(highlightedProjects);

	useEffect(() => {
		console.log(allProjects);
		setProjects(allProjects.map((project: ProjectData) => <AppCard key={project.id} project={project} />));
	}, []);

	return (
		<div data-epo={`epo-appSwitcher-${meta.version}`}>
			<MultipleContainers
				columns={4}
				strategy={rectSortingStrategy}
				children={projects}
				items={{
					highlightedProjects: transformToSimpleArray(highlightedProjects),
					allProjects: transformToSimpleArray(defProjects),
				}}
				wrapperStyle={() => ({
					width: 92,
					height: 116,
					borderRadius: 4,
				})}
				minimal
				vertical
			/>
		</div>
	);
};

const transformToSimpleArray = (projectArray: ProjectData[]): Array<string | number> => {
	let simpleArray: Array<string | number> = [];
	projectArray.forEach(project => simpleArray.push(project.id));
	return simpleArray;
};
