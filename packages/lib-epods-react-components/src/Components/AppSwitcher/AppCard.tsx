import * as React from 'react';
import { Icon } from '..';
import DragIndicator from '../../Icons/DragIndicator';
import { ProjectData } from '../Header-next/types';

export const AppCard = (props: { project: ProjectData }) => {
	const { project } = props;
	const { id, label, icon, url } = project;

	const openApp = () => {
		if (url) window.open(url, '_blank');
	};

	return (
		<section
			key={id}
			data-epods-projectid={id}
			className="w-100 h-100 d-flex flex-column align-items-center epods-switcher-wrapper"
			style={{ padding: '16px 8px 12px 8px' }}
			onClick={() => openApp()}
		>
			<DragIndicator className="epods-switcher-handle" />
			{icon ? (
				<img src={icon} alt={label} className="epods-switcher-image" />
			) : (
				<Icon icon="mode_edit" size="large" className="epods-switcher-icon" />
			)}
			<p className="epods-switcher-text  m-0 h-100">{label}</p>
		</section>
	);
};
