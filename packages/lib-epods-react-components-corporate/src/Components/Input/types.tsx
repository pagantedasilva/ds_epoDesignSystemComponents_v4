import { InputProps as BaseInputProps } from '@epo/epods-react-components-neutral/src/Components/Input';

export type InputProps = Omit<
	BaseInputProps,
	| 'asTitle'
	| 'phantom'
	| 'iconBefore'
	| 'iconAfter'
	| 'warning'
	| 'clearable'
	| 'disableClearTooltip'
	| 'size'
	| 'clearTooltipPlacement'
	| 'onClearClick'
	| 'onlyIcon'
>;
