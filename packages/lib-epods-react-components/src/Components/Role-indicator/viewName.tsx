import React from 'react';
import { StyleObject } from 'styletron-react';
import { useStyletron } from '../../Themes';
import { TETHER_PLACEMENT } from '../Tooltip/types';
import { Truncated } from '../Typography';
import { nameStyles } from './styles';


type NameProps = {
	nameProps?: any;
	clampLine?: number;
	tooltipDelay?: number;
	tooltipPlacement?: TETHER_PLACEMENT[keyof TETHER_PLACEMENT];
	letterBreak?: boolean;
	size?: string;
	asBadge?: boolean;
} & Omit<React.ComponentProps<'p'>, 'ref'>;

export const Name = ({
	children,
	nameProps = { className: '' },
	clampLine = 1,
	letterBreak = true,
	size,
	asBadge = false,
}: NameProps) => {
	const { className, ...restNameProps } = nameProps;
	const [css] = useStyletron();

	let myRef = React.createRef<any>();

	return (
		<div ref={myRef} className={css({ flex: '1 1 0%', overflow: 'hidden', display: 'flex', alignItems: 'center' })}>
			<p
					data-testid='epo-role-name'
					{...restNameProps}
					className={`${className} ${css({
						...nameStyles(
							size,
							asBadge,
						) as StyleObject,
						maxWidth: 'max-content'
					})}`}
				>
				<Truncated
					{...nameProps}
					truncate={clampLine}
					letterBreak={letterBreak}
					styles={'SPAN'}
				>
					{children} 
					</Truncated>
				</p>
		</div>
	);
};