import { webComponentHoc } from '../../utils/hoc';
import { Datepicker } from '@epo/epods-react-components';
import { DatepickerMixins } from './DatepickerMixins';

//Attributes to change
const attr = [
	'value',
	'minDate',
	'maxDate',
	'onChange',
	'size',
	'disabled',
	'range',
	'positive',
	'error',
	'timeSelectEnd',
	'timeSelectStart',
	'required',
	'label',
];
export const datepicker = webComponentHoc('epo-date-picker', Datepicker, attr, DatepickerMixins);
