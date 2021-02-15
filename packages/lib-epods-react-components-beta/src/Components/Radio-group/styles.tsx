export const RadioGroupRoot = (props: any) => {
	return {
		alignItems: 'flex-top',
		flexFlow: props.align == 'horizontal' ? 'row wrap' : 'column wrap',
	};
};
