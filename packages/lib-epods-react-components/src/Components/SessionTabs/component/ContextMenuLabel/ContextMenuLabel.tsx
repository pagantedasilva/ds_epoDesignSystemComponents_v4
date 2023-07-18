import React from 'react';
import { MIcon } from 'src/Components/Icon';

interface ContextMenuLabelProps extends React.HTMLProps<HTMLLabelElement> {
    icon: string;
}

/**
 * Temporary component, the implementation is given from the DS v2 sources
 * Should be removed when migrate to the Contextmenu-next
 */
const ContextMenuLabel = (props: ContextMenuLabelProps) => {
    const { children, icon } = props;
	return (
		<div style={{ display: 'flex' }}>
			<div style={{ flexShrink: 0, marginRight: 'var(--epods--space-inset-s)' }}>
				{icon && <MIcon icon={icon} />}
			</div>
			<div
				style={{
					flex: '1 1 auto',
					whiteSpace: 'nowrap',
					overflow: 'hidden',
					textOverflow: 'ellipsis',
					paddingRight: '1.6rem',
				}}
			>
				{children}
			</div>
		</div>
	);
};

export default ContextMenuLabel;
