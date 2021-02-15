import { ReactNode } from "react";

export interface IBadgeColors {
	green: 'green';
	grey: 'grey';
	red: 'red';
}

export interface IBadgeProps {
	ariaLabel?: string;
	ariaLabelledby?: string;
	theme?: keyof IBadgeColors;
	children?: ReactNode;
	className?: string;
}
