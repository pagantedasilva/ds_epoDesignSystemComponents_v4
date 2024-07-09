import React from 'react';
import * as styles from './styleConstants';
import './styles.scss'

const ResponsiveLayout = ({ showSidebar }: { showSidebar: boolean }) => {
	return (
		<div className="my-layout" style={styles.myLayoutStyle}>
			{showSidebar ? (
				<div className="sidebar" style={styles.sidebarStyle}>
					Sidebar contenido
				</div>
			) : (
				<></>
			)}
			<div className="content" style={styles.contentStyle}>
				Contenido principal
			</div>
			<div className="separation" style={styles.separationStyle}></div>
			<div className="side-content" style={styles.sideContentStyle}>
				Contenido tercera columna
			</div>
		</div>
	);
};

export default ResponsiveLayout;
