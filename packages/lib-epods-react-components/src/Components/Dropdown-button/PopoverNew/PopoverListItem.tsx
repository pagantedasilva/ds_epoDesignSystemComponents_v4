import * as React from 'react';
import { useStyletron } from 'styletron-react';
import { MIcon } from '../../Icon';

interface PopoverListItemProps {
	label: string | any;
	icon?: any;
	disabled?: boolean;
	isNested?: boolean;
}

export const PopoverListItem = (props: PopoverListItemProps) => {
	const [css] = useStyletron();

	const {
		label,
		icon,
		disabled,
		isNested,
		// size = 'default',
		// ...rest
	} = props;

	return (
		<div
			className={css({
				display: 'flex',
				alignItems: 'center',
				width: '100%',
				borderRadius: 'var(--epods--list-item-border-radius)',
				padding: 'var(--epods--space-inset-xs)',
				height: '30px',
				justifyContent: 'space-between',
				gap: '7px',

				cursor: disabled ? 'default' : 'pointer',
				':hover': {
					backgroundColor: disabled ? undefined : 'var(--epods--color-bg-visited)',
					border: disabled ? undefined : 'var(--epods--list-item-hover-border)',
				},
				':disabled, [aria-disabled="true"]': {
					backgroundColor: 'transparent !important',
					color: 'var(--epods--color-text-disabled)',
				},
			})}
		>
			<div
				className={css({
					display: 'flex',
					alignItems: 'center',
					gap: '6px',
					paddingLeft: !icon ? '24px' : undefined, // 18px the icon with + 6px gap
				})}
			>
				{icon && <MIcon icon={icon} />}
				<div
					className={css({
						fontFamily: 'var(--epods--font-secondary)',
						fontWeight: '100',
						fontSize: '16px',
						// size === 'compact'
						// 	? 'var(--epods--dropdown-compact-font-size)'
						// 	: size === 'large'
						// 	? 'var(--epods--dropdown-large-font-size)'
						// 	: size === 'mini'
						// 	? 'var(--epods--dropdown-mini-font-size)'
						// 	: 'var(--epods--dropdown-default-font-size)',
					})}
				>
					{label}
				</div>
			</div>
			{isNested && <MIcon icon={'keyboard_arrow_right'} />}
		</div>
	);
};

export const PopoverSeparator = () => {
	const [css] = useStyletron();

	return (
		<hr
			className={css({
				borderTop: '1px solid var(--epods--color-border-light)',
				width: '95%',
			})}
		></hr>
	);
};
