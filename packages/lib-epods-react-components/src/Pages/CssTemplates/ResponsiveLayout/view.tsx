import React, { forwardRef, useState } from 'react';
import { Button } from '../../../Components/Button/index';
import './styles.scss';
import { IDummyProps } from './types';

export const View = forwardRef<HTMLDivElement, IDummyProps>((props, ref) => {
	const { sideBarContent, primaryContent, secondaryContent } = props;
	const [showSidebar, setShowSidebar] = useState<boolean>(true);

	const toggleSidebar = () => setShowSidebar(prev => !prev);

	return (
		<div ref={ref} className="responsiveLayout">
			<div className="p-m border-bottom">
				<Button theme="minimal" iconBefore="menu" onClick={toggleSidebar} size="large" />
			</div>
			<div className="my-layout">
				{showSidebar && (
					<>
						<div className="sidebar">{sideBarContent}</div>
						<div className="hidden-sidebar">{sideBarContent}</div>
					</>
				)}
				<div className="content">{primaryContent}</div>
				<div className="separation" />
				<div className="side-content">{secondaryContent}</div>
			</div>
		</div>
	);
});
