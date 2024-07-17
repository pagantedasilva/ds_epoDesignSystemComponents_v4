export const rootStyles = (focused, disableFocusRing) => {
	return {
		// backgroundColor: focused ? 'black' : 'red',
		height: 'var(--epods--input-height)',
		...(focused &&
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
	};
};

export const inputStyles = {
	height: 'var(--epods--input-height)',
	fontSize: 'var(--epods--font-size-h5)',
	lineHeight: 'var(--epods--line-height-h5)',
	paddingLeft: 'var(--epods--input-padding-x)',
	paddingRight: 'var(--epods--input-padding-x)',
	paddingTop: 'var(--epods--input-padding-y)',
	paddingBottom: 'var(--epods--input-padding-y)',
};
