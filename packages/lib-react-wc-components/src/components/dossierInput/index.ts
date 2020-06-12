import { webComponentHoc } from '../../utils/hoc';
import { StDossierInput as DossierInput } from '@epo/epods-react-components';
import { DossierInputMixins } from './DossierInputMixins';

//Attributes to change
const attr = ['icon'];
export const dossierInput = webComponentHoc('epo-dossier-input', DossierInput, attr, DossierInputMixins);
