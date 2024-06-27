import { ReactElement } from 'react';

export type DropdownSelectorProps = {
	children: ReactElement<DropdownSelectorOptionProps> | ReactElement<DropdownSelectorOptionProps>[];
	variant?: 'main' | 'secondary';
	insetFocus?: boolean;
	onSelect?: (value) => void;
} & React.ComponentProps<'div'>;

export type DropdownSelectorOptionProps = {
	children: React.ReactNode;
	value?: string;
	closedDisplayValue?: string;
	key?: string;
	defaultSelected?: boolean;
} & React.ComponentProps<'div'>;

export type OptionValueProps = {
	closedDisplayValue: string;
} & React.ComponentProps<'div'>;
