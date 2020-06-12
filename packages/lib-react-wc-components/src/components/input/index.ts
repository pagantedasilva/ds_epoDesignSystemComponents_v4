import { webComponentHoc } from '../../utils/hoc';
import { StInput as Input } from '@epo/epods-react-components';
import { InputMixins } from './InputMixins';

//Attributes to change
const attr = [
	'tooltip',
	'onChange',
	'placeholder',
	'label',
	'caption',
	'value',
	'size',
	'errorMessage',
	'positive',
	'error',
	'disabled',
	'iconBefore',
	'iconAfter',
	'required',
	'clearable',
	'type',
	'name',
];
export const input = webComponentHoc('epo-input', Input, attr, InputMixins);
