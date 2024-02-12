import React, { KeyboardEvent } from 'react';
import { Icon } from '..';
import DragIndicator from '../../Icons/DragIndicator';
import ZoomOutMap from '../../Icons/ZoomOutMap';
import { useStyletron } from '../../Themes';
import { focusRingInset } from '../../Themes/base/focusRing';
import { ProjectData } from '../Header-next/types';

export const AppCard = (props: { project: ProjectData }) => {
	const { project } = props;
	const { id, label, icon, url } = project;
	const [css]: any = useStyletron();

	const openApp = () => {
		if (url) window.open(url, '_blank');
	};

	const onKeyDown = (e: KeyboardEvent<HTMLAnchorElement>) => {
		// Prevents default behavior to start Drag & Drop mode.
		if (e.key === 'Enter') {
			e.preventDefault();
			openApp();
		}
	};

	return (
		<section className={'h-100 epods-switcher-wrapper '}>
			<a
				onKeyDown={onKeyDown}
				key={id}
				data-epods-projectid={id}
				className={'pr-s pl-s pb-s2 ' + css({ ':focus': focusRingInset })}
				href={url}
				target="_blank"
				rel="noopener 
				noreferrer
			>
				<DragIndicator className="epods-switcher-handle" />
				<ZoomOutMap className="epods-switcher-indicator" size="15px" />
				<div className="epods-switcher-logo">
					{icon ? (
						<img src={icon} alt={`${label} logo`} className="epods-switcher-logo-image" />
					) : (
						<Icon icon="mode_edit" size="large" className="epods-switcher-logo-icon" />
					)}
				</div>
				<p className="epods-switcher-text m-0">{label}</p>
			</a>
		</section>
	);
};
