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
	spacing?: string;
}
