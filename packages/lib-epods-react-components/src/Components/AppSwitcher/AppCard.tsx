import React, { KeyboardEvent, ReactNode } from 'react';
import { Icon } from '..';
import DragIndicator from '../../Icons/DragIndicator';
import ZoomOutMap from '../../Icons/ZoomOutMap';
import { useStyletron } from '../../Themes';
import { focusRingInset } from '../../Themes/base/focusRing';
import { ProjectData } from '../Header-next/types';

// Multicolored Icons
import CKTLogo from './logos/CKT.svg';
import EPOServicePortalLogo from './logos/EPOServicePortal.svg';
import Smartway2Logo from './logos/Smartway2.svg';
import SuccesFactorsLogo from './logos/SuccesFactors.svg';
import EPyQUE from './logos/EPyQUE.svg';
import Temporary from './logos/Temporary.svg';
import Intranet from './logos/Intranet.svg';

const iconMap = {
	CKTLogo: CKTLogo,
	EPOServicePortalLogo: EPOServicePortalLogo,
	Smartway2Logo: Smartway2Logo,
	SuccesFactorsLogo: SuccesFactorsLogo,
	EPyQUELogo: EPyQUE,
	TemporaryLogo: Temporary,
	IntranetLogo: Intranet,
};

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
		<section className={'h-100 epods-switcher-wrapper'}>
			<a
				onKeyDown={onKeyDown}
				key={id}
				data-epods-projectid={id}
				className={'pr-s pl-s pb-s2 ' + css({ ':focus': focusRingInset })}
				href={url}
				target="_blank"
				rel="noopener noreferrer"
			>
				<DragIndicator className="epods-switcher-handle" />
				<ZoomOutMap className="epods-switcher-indicator" size="15px" />
				<div className="epods-switcher-logo">
					{icon ? (
						SetupIcon(project)
					) : (
						<Icon icon="mode_edit" size="large" className="epods-switcher-logo-icon" />
					)}
				</div>
				<p className="epods-switcher-text m-0">{label}</p>
			</a>
		</section>
	);
};

const SetupIcon = (project: ProjectData): ReactNode => {
	const { label, icon, iconSource } = project;
	let IconNode: ReactNode;
	switch (iconSource) {
		case 'ICON':
			IconNode = <Icon icon={icon} size="large" className="epods-switcher-logo-icon" />;
			break;
		case 'SVG':
			IconNode = <img src={iconMap[icon]} alt={`${label} icon`} className="epods-switcher-logo-image" />;
			break;
		case 'BASE64':
			IconNode = <img src={icon} alt={`${label} logo`} className="epods-switcher-logo-image" />;
			break;
		// If no source is specified, placeholder icon will be shown
		default:
			IconNode = <Icon icon="mode_edit" size="large" className="epods-switcher-logo-icon" />;
			break;
	}
	return IconNode;
};
