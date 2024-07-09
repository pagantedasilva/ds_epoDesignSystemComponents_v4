import React, { useState } from 'react';
import { Button } from '../../../Components/Button/index';
import { headerShortcuts } from '../../../Components/Header-next/index';
import { EPOLogoBase64 } from '../../../Components/Header/EPOLogo';
import { Header } from '../../../Components/Header/index';
import { KeyboardShortcutsProvider } from '../../../Lib/KeyboardShortcuts/KeyboardShortcutsProvider';
import * as styles from './styleConstants';
import './styles.scss';
import { IDummyProps } from './types';

export const View = React.forwardRef((props: IDummyProps, ref: any) => {
	const [showSidebar, setShowSidebar] = useState<boolean>(props.showSidebarProp);

	return (
		<div ref={ref} className="responsiveLayout">
			<Header
				logo={EPOLogoBase64}
				appName={props.appName}
				leftSide={<Button iconBefore="menu" />}
				globalMenu={<Button iconBefore="menu" />}
				onClickGlobalMenu={() => setShowSidebar(value => !value)}
				zIndex={9999}
				className="header"
			/>
			<div className="my-layout" style={styles.myLayoutStyle}>
				{showSidebar ? (
					<>
						<div className="sidebar" style={styles.sidebarStyle}>
							Sidebar contenido
						</div>
						<div className="hidden-sidebar" style={styles.sidebarStyle}>
							Sidebar contenido
						</div>
					</>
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
		</div>
	);
});
