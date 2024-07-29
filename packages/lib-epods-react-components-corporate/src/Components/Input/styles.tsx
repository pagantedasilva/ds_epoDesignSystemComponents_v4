export const rootStyles = ({
	$isFocused,
	$disabled,
	error,
	positive,
	disableFocusRing,
}: {
	$isFocused?: boolean;
	$disabled?: boolean;
	error?: boolean;
	positive?: boolean;
	disableFocusRing?: boolean;
}) => {
	return {
		height: 'var(--epods--input-height)',
		...($isFocused && !error && !positive && {
				borderBottomColor: 'var(--epods--color-corporate-focus-inverted) !important',
				borderTopColor: 'var(--epods--color-corporate-focus-inverted) !important',
				borderLeftColor: 'var(--epods--color-corporate-focus-inverted) !important',
				borderRightColor: 'var(--epods--color-corporate-focus-inverted) !important',
				boxShadow:
					'0 0 0px 1px var(--epods--color-corporate-focus-inverted), 0 0 0px 3px var(--epods--color-corporate-focus) !important',
			}),
		...($disabled && {
			backgroundColor: 'var(--epods--color-bg-light) !important',
			borderBottomColor: 'var(--epods--color-border-disabled)',
			borderTopColor: 'var(--epods--color-border-disabled)',
			borderLeftColor: 'var(--epods--color-border-disabled)',
			borderRightColor: 'var(--epods--color-border-disabled)',
		}),
		...(error && {
			backgroundColor: 'var(--epods--color-corporate-error-bg) !important',
			borderBottomColor: 'var(--epods--color-corporate-error) !important',
			borderTopColor: 'var(--epods--color-corporate-error) !important',
			borderLeftColor: 'var(--epods--color-corporate-error) !important',
			borderRightColor: 'var(--epods--color-corporate-error) !important',
		}),
		...(positive && {
			backgroundColor: 'var(--epods--color-corporate-success-bg) !important',
			borderBottomColor: 'var(--epods--color-corporate-success) !important',
			borderTopColor: 'var(--epods--color-corporate-success) !important',
			borderLeftColor: 'var(--epods--color-corporate-success) !important',
			borderRightColor: 'var(--epods--color-corporate-success) !important',
		}),
	};
};
