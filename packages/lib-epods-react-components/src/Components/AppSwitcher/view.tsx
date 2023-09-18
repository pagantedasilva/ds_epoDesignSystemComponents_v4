import React, { useEffect, useState, ReactNode } from 'react';
import { DragAndDrop } from '../Drag-and-drop';
import * as meta from '../../meta-data.json';
import { AppCard } from './AppCard';

export const View = (props: any) => {
	const user = props.items;
	const [projects, setProjects] = useState<ReactNode[]>([]);

	useEffect(() => {
		setProjects(user.allProjects.map((project: string) => <AppCard key={project} project={project} />));
	}, []);

	return (
		<DragAndDrop
			data-epo={`epo-appSwitcher-${meta.version}`}
			dndTemplate="Custom"
			items={{ highlightedProjects: user.highlightedProjects, allProjects: user.allProjects }}
			children={projects}
		/>
	);
};
