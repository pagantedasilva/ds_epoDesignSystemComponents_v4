export const PopoverOverrides = (props: any) => {
	return {
		Inner: {
			style: () => {
				return {
					backgroundColor: props.theme == 'tooltip' ? 'var(--epods--color-tag-default)' : 'white',
				};
			},
		},
		Body: {
			style: () => {
				return {
					zIndex: 99,
				};
			},
		},
	};
};
