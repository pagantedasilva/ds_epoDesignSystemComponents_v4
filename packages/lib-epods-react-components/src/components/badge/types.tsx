export interface IBadgeColors {
	red: 'red';
	green: 'green';
	primary: 'primary';
}

export interface IBadgeProps {
	ariaLabel?: string;
	ariaLabelledby?: string;
	color?: keyof IBadgeColors;
	children: string;
	spacing?:
		| 'space-stack-xs'
		| 'space-stack-s'
		| 'space-stack-m'
		| 'space-stack-l'
		| 'space-stack-xl'
		| 'space-inline-xs'
		| 'space-inline-s'
		| 'space-inline-m'
		| 'space-inline-l'
		| 'space-inline-xl';
}
