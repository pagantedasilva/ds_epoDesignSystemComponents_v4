import { IDummyProps as BaseFormControlProps } from '@epo/epods-react-components/src/Components/Form-control/types';

export type FormControlProps = Omit<
	Omit<
		Omit<Omit<Omit<BaseFormControlProps, 'isCaptionOverlay'>, 'overlayCaptionMaxWidth'>, 'overlayCaptionMinWidth'>,
		'caption'
	>,
	'size'
> & { helper?: React.ReactNode };
