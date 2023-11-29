import React, { useEffect, useState, ReactNode } from 'react';
import * as meta from '../../meta-data.json';
import { AppCard } from './AppCard';
import { MultipleContainers } from './components/MultipleContainers';
import { rectSortingStrategy } from '@dnd-kit/sortable';
import { ISmartProps } from './types';
import { ProjectData, UserData } from '../Header-next/types';
import { UniqueIdentifier } from '@dnd-kit/core';
import { ArrowDirection, FocusManager } from '../../Lib/FocusManager';

export const View = (props: ISmartProps) => {
	const [projects, setProjects] = useState<ReactNode[]>([]);
	const { userData, isDraggable, onStateChange } = props;
	const allProjects = userData?.allProjects ?? [];
	const highlightedProjects = userData?.highlightedProjects ?? [];
	const fullProjects = allProjects.concat(highlightedProjects);

	useEffect(() => {
		setProjects(fullProjects.map((project: ProjectData) => <AppCard key={project.id} project={project} />));
	}, []);

	return (
		<div data-epo={`epo-appSwitcher-${meta.version}`}>
			{isDraggable ? (
				<MultipleContainers
					columns={4}
					strategy={rectSortingStrategy}
					children={projects}
					items={{
						highlightedProjects: transformToSimpleArray(highlightedProjects),
						allProjects: transformToSimpleArray(allProjects),
					}}
					wrapperStyle={() => ({
						width: 92,
						height: 116,
						borderRadius: 4,
					})}
					minimal
					vertical
					onStateChange={items => {
						const { newAllProject, newHighlightedProjects } = updateUserData(items, fullProjects);
						const newUserData: UserData = {
							...(userData as UserData),
							allProjects: newAllProject,
							highlightedProjects: newHighlightedProjects,
						};
						onStateChange && onStateChange(newUserData);
					}}
				/>
			) : (
				<FocusManager enableLooping whitelistSelector="section" direction={ArrowDirection.LeftRight}>
					<div className="epods-switcher-no-drag">
						{projects.map(project => {
							return project;
						})}
					</div>
				</FocusManager>
			)}
		</div>
	);
};

const updateUserData = (
	newState: {
		allProjects: UniqueIdentifier[];
		highlightedProjects: UniqueIdentifier[];
	},
	projectsState: ProjectData[],
): {
	newAllProject: ProjectData[];
	newHighlightedProjects: ProjectData[];
} => {
	const { allProjects, highlightedProjects } = newState;
	const projectsMap = new Map(projectsState.map(obj => [obj.id, obj]));

	const newAllProject = simpleArrayToProjectObject(allProjects, projectsMap);
	const newHighlightedProjects = simpleArrayToProjectObject(highlightedProjects, projectsMap);

	return { newAllProject: newAllProject, newHighlightedProjects: newHighlightedProjects };
};

const simpleArrayToProjectObject = (
	simpleArray: UniqueIdentifier[],
	projectsMap: Map<UniqueIdentifier, ProjectData>,
): ProjectData[] => {
	return simpleArray.map(id => projectsMap.get(id)!);
};

const transformToSimpleArray = (projectArray: ProjectData[]): Array<string | number> => {
	const simpleArray: Array<string | number> = [];
	projectArray.forEach(project => simpleArray.push(project.id));
	return simpleArray;
};
