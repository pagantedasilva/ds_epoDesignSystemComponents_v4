import React, { useRef } from 'react';
import { ContextMenu, ContextMenuProps } from 'primereact/contextmenu';
import './styles.scss';
import './styles-theme.scss';

// eslint-disable-next-line @typescript-eslint/no-unused-vars
 const View = (props: any) => {
	const cm = useRef<any>(null);

	return (
		<ContextMenu {...props} />
	);
};



export default View;