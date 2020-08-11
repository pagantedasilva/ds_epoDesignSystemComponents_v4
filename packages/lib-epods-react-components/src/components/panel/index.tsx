import React from 'react';
import { ViewPanel } from './viewPanel';
import { withPermissionsProps } from '../../hoc/withPermissions';
import { withStyletron } from '../../hoc/withStyletron';
import { IDummyProps, IOpenInterface } from './types';

/**
 * Panel
 */
type EpoType = IDummyProps & withPermissionsProps;

const EpoPanel = (props: EpoType & IOpenInterface) => {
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

	return <ViewPanel onClick={e => handleClick(e)} onKeyDown={e => handleKeydown(e)} expanded={status} {...rest} />;
};
export const Panel = EpoPanel;
export const StPanel = withStyletron(Panel);
