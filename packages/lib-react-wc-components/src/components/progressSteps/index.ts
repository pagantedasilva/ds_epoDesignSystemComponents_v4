import { webComponentHoc } from '../../utils/hoc';
import { ProgressSteps } from '@epo/epods-react-components';
import { ProgressStepsMixins } from './ProgressStepsMixins';

//Attributes to change
const attrProgressSteps = ['current', 'items', 'numbered', 'previousButton', 'nextButton', 'onFinishButton'];
export const progressSteps = webComponentHoc(
	'epo-progress-steps',
	ProgressSteps,
	attrProgressSteps,
	ProgressStepsMixins,
);
