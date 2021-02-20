import { ReactNode } from "react";
import { BaseCustomProps } from '../../Utilities/types/SharedProps';

export interface IBadgeColors {
	green: 'green';
	grey: 'grey';
	red: 'red';
}

export interface IBadgeProps extends BaseCustomProps {
	theme?: keyof IBadgeColors;
	children?: ReactNode;
}
