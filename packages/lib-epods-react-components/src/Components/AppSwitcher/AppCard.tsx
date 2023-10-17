import * as React from 'react';
import { Icon } from '..';
import DragIndicator from '../../Icons/DragIndicator';
import { ProjectData } from '../Header-next/types';
import { focusRing, focusRingInset } from '../../Themes/base/focusRing';
import { useStyletron } from '../../Themes';
import { useFocusManager } from '../../Lib/FocusManager';

export const AppCard = (props: { project: ProjectData }) => {
	const { project } = props;
	const { id, label, icon, url } = project;
	const [css]: any = useStyletron();

	const openApp = () => {
		if (url) window.open(url, '_blank');
	};

	
	let focusManager = useFocusManager();
	let onKeyDown = (e: { key: any }) => {
		switch (e.key) {
			case 'ArrowDown':
				focusManager.focusNext({ wrap: true });
				focusManager.focusNext({ wrap: true });
				focusManager.focusNext({ wrap: true });
				focusManager.focusNext({ wrap: true });
				break;
			case 'ArrowUp':
				focusManager.focusPrevious({ wrap: true });
				focusManager.focusPrevious({ wrap: true });
				focusManager.focusPrevious({ wrap: true });
				focusManager.focusPrevious({ wrap: true });
				break;
		}
	};

	return (
		<section
			key={id}
			data-epods-projectid={id}
			className={"w-100 h-100 d-flex flex-column align-items-center epods-switcher-wrapper " + css({ padding: '16px 8px 12px 8px', ':focus': focusRingInset })}
			tabIndex={0}
			onClick={() => openApp()}
			onKeyDown={onKeyDown}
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
