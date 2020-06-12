import { webComponentHoc } from '../../utils/hoc';
import { Tag } from '@epo/epods-react-components';
import { TagMixins } from './TagMixins';

//Attributes to change
const attr = [
	'kind',
	'type',
	'closeable',
	'number',
	'numberRed',
	'numberGreen ',
	'onClick',
	'onActionClick',
	'tooltip',
	'text',
];
export const tag = webComponentHoc('epo-tag', Tag, attr, TagMixins);
