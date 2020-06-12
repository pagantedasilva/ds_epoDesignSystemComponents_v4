import { webComponentHoc } from '../../utils/hoc';
import { ProgressBar } from '@epo/epods-react-components';
import { ProgressBarMixins } from './ProgressBarMixins';

//Attributes to change
const attr = ['value', 'showLabel', 'getProgressLabel', 'barType', 'max'];
export const progressBar = webComponentHoc('epo-progress-bar', ProgressBar, attr, ProgressBarMixins);
