import React from 'react';
import { ISmartProps } from './types';
import { ViewPanel } from './viewPanel';

export { PanelFooter } from './viewPanel';

export type PanelProps = ISmartProps;

export const Panel = (props: ISmartProps) => {
	const { onClick, onKeyDown, ...rest } = props;
	const [status, setStatus] = React.useState(props.expanded);

	const handleClick = (e: Event) => {
		setStatus(!status);
		props.onClick && props.onClick(e);
	};

	const handleKeydown = (e: KeyboardEvent) => {
		if (e.which == 13 || e.keyCode == 13) {
			setStatus(!status);
		}
		props.onKeyDown && props.onKeyDown(e);
	};

	return (
		<ViewPanel
			status={status}
			onClick={e => handleClick(e)}
			onKeyDown={e => handleKeydown(e)}
			expanded={status}
			{...rest}
		/>
	);
};
