import { webComponentHoc } from '../../utils/hoc';
import { Card } from '@epo/epods-react-components';
import { CardMixins } from './CardMixins';

//Attributes to change
const attr = ['title', 'image', 'icon', 'action', 'onAction', 'noMargin', 'fullHeight'];
export const card = webComponentHoc('epo-card', Card, attr, CardMixins);
