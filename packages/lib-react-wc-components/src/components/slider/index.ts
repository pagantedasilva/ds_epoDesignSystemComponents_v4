import { webComponentHoc } from '../../utils/hoc';
import { Slider } from '@epo/epods-react-components';
import { SliderMixins } from './SliderMixins';

//Attributes to change
const attr = ['value', 'min', 'max', 'step', 'sliderType', 'onChange'];
export const slider = webComponentHoc('epo-slider', Slider, attr, SliderMixins);
