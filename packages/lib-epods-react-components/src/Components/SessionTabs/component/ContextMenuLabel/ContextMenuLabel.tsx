import React from 'react';
import { MIcon } from 'src/Components/Icon';
import { useStyletron } from 'styletron-react';

interface ContextMenuLabelProps extends React.HTMLProps<HTMLLabelElement> {
	icon: string;
}

/**
 * Temporary component, the implementation is given from the DS v2 sources
 * Should be removed when migrate to the Contextmenu-next
 */
const ContextMenuLabel = (props: ContextMenuLabelProps) => {
	const [css] = useStyletron()
	const { children, icon } = props;
	return (
		<div className={css({ display: 'flex' })}>
			<div className={css({ flexShrink: 0, marginRight: 'var(--epods--space-inset-s)' })}>
				{icon && <MIcon icon={icon} />}
			</div>
			<div
				className={css({
					flex: '1 1 auto',
					whiteSpace: 'nowrap',
					overflow: 'hidden',
					textOverflow: 'ellipsis',
					paddingRight: '1.6rem',
				})}
			>
				{children}
			</div>
		</div>
	);
};

export default ContextMenuLabel;
