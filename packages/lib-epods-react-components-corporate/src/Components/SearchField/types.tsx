import { InputProps } from '@epo/epods-react-components/lib/Components/Input';

export type SearchFieldProps = Omit<InputProps, 'size'> & {
	size?: 'medium' | 'large';
	buttonIcon?: string;
	onSearch?: (value: string, event?: Event) => void;
	onClearClick: () => void;
};
