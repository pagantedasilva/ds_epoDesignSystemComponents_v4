import { BaseCustomProps } from '@epo/epods-react-components/src/Utilities/types/SharedProps';

export type SearchFieldProps = BaseCustomProps & {
	variant?: 'medium' | 'large';
	buttonIcon?: string;
	disabled?: boolean;
	onSearch?: (value: string, event?: Event) => void;
};
