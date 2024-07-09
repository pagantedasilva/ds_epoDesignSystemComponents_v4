import React, { useState, forwardRef } from 'react';
import { Button } from '../../../Components/Button/index';
import * as styles from './stylesConstants';
import './styles.scss';
import { IDummyProps } from './types';

export const View = forwardRef<HTMLDivElement, IDummyProps>((props, ref) => {
	const { showSidebarProp, sideBarContent, primaryContent, secondaryContent } = props;
	const [showSidebar, setShowSidebar] = useState<boolean>(showSidebarProp);

	const toggleSidebar = () => setShowSidebar(prev => !prev);

	return (
		<div ref={ref} className="responsiveLayout">
			<div className="p-m border-bottom">
				<Button theme="minimal" iconBefore="menu" onClick={toggleSidebar} size="large" />
			</div>
			<div className="my-layout" style={styles.myLayoutStyle}>
				{showSidebar && (
					<>
						<div className="sidebar" style={styles.sidebarStyle}>
							{sideBarContent}
						</div>
						<div className="hidden-sidebar" style={styles.sidebarStyle}>
							{sideBarContent}
						</div>
					</>
				)}
				<div className="content" style={styles.contentStyle}>
					{primaryContent}
				</div>
				<div className="separation" style={styles.separationStyle}></div>
				<div className="side-content" style={styles.sideContentStyle}>
					{secondaryContent}
				</div>
			</div>
		</div>
	);
});
