import React, { useEffect, useState, ReactNode, KeyboardEvent } from 'react';
import * as meta from '../../meta-data.json';
import { AppCard } from './AppCard';
import { MultipleContainers } from './components/MultipleContainers';
import { rectSortingStrategy } from '@dnd-kit/sortable';
import { ISmartProps } from './types';
import { ProjectData, UserData } from '../Header-next/types';
import { UniqueIdentifier } from '@dnd-kit/core';
import { ArrowDirection, FocusManager } from '../../Lib/FocusManager';

export const View = (props: ISmartProps) => {
	const [projectCards, setProjectCards] = useState<ReactNode[]>([]);
	const { userData, isDraggable, onStateChange, dragOverlayZIndex = 0 } = props;
	const projects = userData?.projects ?? [];

	useEffect(() => {
		setProjectCards(projects.map((project: ProjectData) => <AppCard key={project.id} project={project} />));
	}, []);

	return (
		<div data-epo={`epo-appSwitcher-${meta.version}`}>
			{isDraggable ? (
				<MultipleContainers
					dragOverlayZIndex={dragOverlayZIndex}
					columns={4}
					strategy={rectSortingStrategy}
					children={projectCards}
					items={{ projects: transformToSimpleArray(projects) }}
					wrapperStyle={() => ({
						width: 92,
						height: 116,
						borderRadius: 4,
					})}
					minimal
					vertical
					onStateChange={(newState) => {
						const newProjects = updateUserData(newState.projects, projects);
						const newUserData: UserData = {
							...(userData as UserData),
							projects: newProjects,
						};
						onStateChange && onStateChange(newUserData);
					}}
				/>
			) : (
				<FocusManager enableLooping whitelistSelector="section" direction={ArrowDirection.LeftRight}>
					<div className="epods-switcher-no-drag">
						{projectCards.map((project: ReactNode) => {
							return project;
						})}
					</div>
				</FocusManager>
			)}
		</div>
	);
};

const updateUserData = (newState: UniqueIdentifier[], projectsState: ProjectData[]): ProjectData[] => {
	const projectsMap = new Map(projectsState.map((obj) => [obj.id, obj]));
	return simpleArrayToProjectObject(newState, projectsMap);
};

const simpleArrayToProjectObject = (
	simpleArray: UniqueIdentifier[],
	projectsMap: Map<UniqueIdentifier, ProjectData>,
): ProjectData[] => {
	return simpleArray.map((id) => projectsMap.get(id)!);
};

const transformToSimpleArray = (projectArray: ProjectData[]): Array<string | number> => {
	const simpleArray: Array<string | number> = [];
	projectArray.forEach((project) => simpleArray.push(project.id));
	return simpleArray;
};
