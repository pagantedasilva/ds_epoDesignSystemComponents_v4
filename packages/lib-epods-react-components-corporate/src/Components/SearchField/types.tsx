import { InputProps } from '../Input/types';

export type SearchFieldProps = Omit<
	InputProps,
	'size' | 'iconBefore' | 'iconAfter' | 'positive' | 'error' | 'warning' | 'type' | 'min' | 'max' | 'required'
> & {
	buttonIcon?: string;
	clearTooltipContent?: string;
	onClearClick?: () => void;
	onSearch?: (value: string, event?: Event) => void;
	size?: 'medium' | 'large';
};
