import { IDummyProps as BaseFormControlProps } from '@epo/epods-react-components/src/Components/Form-control/types';
import { ReactNode } from 'react';

export type FormControlProps = Omit<
	Omit<
		Omit<Omit<Omit<BaseFormControlProps, 'isCaptionOverlay'>, 'overlayCaptionMaxWidth'>, 'overlayCaptionMinWidth'>,
		'warning'
	>,
	'size'
>;

export type CaptionProps = {
	caption?: ReactNode;
	error?: ReactNode;
	disabled?: boolean;
};
