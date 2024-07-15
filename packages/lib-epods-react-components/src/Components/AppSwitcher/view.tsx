import { UniqueIdentifier } from '@dnd-kit/core';
import { rectSortingStrategy } from '@dnd-kit/sortable';
import React, { ReactNode, useEffect, useRef, useState } from 'react';
import { ArrowDirection, FocusManager } from '../../Lib/FocusManager';
import * as meta from '../../meta-data.json';
import { AppCard } from './AppCard';
import { MultipleContainers } from './components/MultipleContainers';
import { EPO_APPS } from './EPOApps';
import { ISmartProps, ProjectData } from './types';

export const View = (props: ISmartProps) => {
	const {
		isDraggable,
		onStateChange,
		localStorageKey = 'ds-app-switcher',
		applications = EPO_APPS,
		hasLocalStoragePersistency = false,
		dragOverlayZIndex = 1,
	} = props;
	const SWITCHER_STORAGE_KEY = localStorageKey;
	const [projectCards, setProjectCards] = useState<ReactNode[]>([]);
	const [projects, setProjects] = useState<ProjectData[]>(applications);
	const [items, setItems] = useState<{ projects: Array<string | number> }>({ projects: [] });
	const didMount = useRef(false);

	useEffect(() => {
		// Checking for saved data on initial render call
		if (hasLocalStoragePersistency) {
			const appSwitcherData = localStorage.getItem(SWITCHER_STORAGE_KEY);
			if (!didMount.current && appSwitcherData && appSwitcherData?.length > 0) {
				setProjects(JSON.parse(appSwitcherData));
				didMount.current = true;
			}
		}
		setProjectCards(projects.map((project: ProjectData) => <AppCard key={project.id} project={project} />));
		setItems({ projects: transformToSimpleArray(projects) });
	}, [projects, hasLocalStoragePersistency]);

	return (
		<div data-epo={`epo-appSwitcher-${meta.version}`}>
			{isDraggable ? (
				<MultipleContainers
					dragOverlayZIndex={dragOverlayZIndex}
					columns={4}
					strategy={rectSortingStrategy}
					children={projectCards}
					items={items}
					wrapperStyle={() => ({
						width: 92,
						height: 116,
						borderRadius: 4,
					})}
					minimal
					vertical
					onStateChange={newState => {
						const newProjects = updateUserData(newState.projects, projects);
						onStateChange && onStateChange(newProjects?.length > 0 ? newProjects : projects);
						if (newProjects?.length > 0 && hasLocalStoragePersistency) {
							localStorage.setItem(SWITCHER_STORAGE_KEY, JSON.stringify(newProjects));
						}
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
	const projectsMap = new Map(projectsState.map(obj => [obj.id, obj]));
	return simpleArrayToProjectObject(newState, projectsMap);
};

const simpleArrayToProjectObject = (
	simpleArray: UniqueIdentifier[],
	projectsMap: Map<UniqueIdentifier, ProjectData>,
): ProjectData[] => {
	return simpleArray.map(id => projectsMap.get(id)!);
};

const transformToSimpleArray = (projectArray: ProjectData[]): Array<string | number> => {
	return projectArray.map(project => project.id);
};
