import { webComponentHoc } from '../../utils/hoc';
import { StButton as Button } from '@epo/epods-react-components';
import { ButtonMixin } from './ButtonMixins';

//Attributes to change
const attr = ['theme', 'tooltip', 'onClick', 'disabled', 'isLoading', 'isSelected', 'iconBefore', 'iconAfter', 'text'];
export const epoButton = webComponentHoc('epo-button', Button, attr, ButtonMixin);
