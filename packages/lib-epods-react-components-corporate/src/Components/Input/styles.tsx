//TODO type params
export const rootStyles = ({ $isFocused, $disabled, error, positive, disableFocusRing }) => {
	return {
		// backgroundColor: focused ? 'black' : 'red',
		height: 'var(--epods--input-height)',
		...($isFocused &&
			!error &&
			!disableFocusRing && {
				transition: 'none',
				// borderBottomWidth: '2px',
				// borderTopWidth: '2px',
				// borderLeftWidth: '2px',
				// borderRightWidth: '2px',
				borderBottomColor: 'var(--epods--color-corporate-focus-inverted) !important',
				borderTopColor: 'var(--epods--color-corporate-focus-inverted) !important',
				borderLeftColor: 'var(--epods--color-corporate-focus-inverted) !important',
				borderRightColor: 'var(--epods--color-corporate-focus-inverted) !important',
				boxShadow:
					'0 0 0px 4px var(--epods--color-corporate-focus), 0 0 0px 1px var(--epods--color-corporate-focus-inverted) !important',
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
			boxShadow: '0 0 0px 1px var(--epods--color-corporate-error) !important',
		}),
		...(positive && {
			backgroundColor: 'var(--epods--color-corporate-success-bg) !important',
			borderBottomColor: 'var(--epods--color-corporate-success) !important',
			borderTopColor: 'var(--epods--color-corporate-success) !important',
			borderLeftColor: 'var(--epods--color-corporate-success) !important',
			borderRightColor: 'var(--epods--color-corporate-success) !important',
			boxShadow: '0 0 0px 1px var(--epods--color-corporate-success) !important',
		}),
		...(positive &&
			$isFocused &&
			!disableFocusRing && {
				boxShadow:
					'0 0 0px 1px var(--epods--color-corporate-success), 0 0 0px 3px var(--epods--color-corporate-success-bg-darker) !important',
			}),
	};
};

export const inputStyles = {
	color: 'var(--epods--color-corporate-cool-grey-15)',
	height: 'var(--epods--input-height)',
	fontSize: 'var(--epods--font-size-h5)',
	lineHeight: 'var(--epods--line-height-h5)',
	paddingLeft: 'var(--epods--input-padding-x)',
	paddingRight: 'var(--epods--input-padding-x)',
	paddingTop: 'var(--epods--input-padding-y)',
	paddingBottom: 'var(--epods--input-padding-y)',
};
