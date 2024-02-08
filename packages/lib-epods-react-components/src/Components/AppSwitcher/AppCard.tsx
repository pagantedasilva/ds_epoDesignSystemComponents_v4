import React, { KeyboardEvent, MouseEvent } from 'react';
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

	const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
		if (e.key === 'Enter') {
			e.preventDefault();
			openApp();
		}
	};

	const mouseDownHandler = (event: MouseEvent<HTMLElement>) => {
		console.log(event.button);
		if (event.button === 1) {
			// do something on middle mouse button click
			// console.log(event);
		}
	};

	return (
		<section
			key={id}
			data-epods-projectid={id}
			className={'h-100 epods-switcher-wrapper '}
			onClick={() => openApp()}
			onMouseDown={mouseDownHandler}
		>
			<div className={'pr-s pl-s pb-s2 ' + css({ ':focus': focusRingInset })} tabIndex={0} onKeyDown={onKeyDown}>
				<DragIndicator className="epods-switcher-handle" />
				<ZoomOutMap className="epods-switcher-indicator" size="small" />
				<div className="p-m epods-switcher-logo">
					{icon ? (
						<img src={icon} alt={`${label} logo`} className="epods-switcher-logo-image" />
					) : (
						<Icon icon="mode_edit" size="large" className="epods-switcher-logo-icon" />
					)}
				</div>
				<p className="epods-switcher-text m-0">{label}</p>
			</div>
		</section>
	);
};
