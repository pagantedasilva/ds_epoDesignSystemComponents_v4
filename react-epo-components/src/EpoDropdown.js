import Rendered from '@epo/react-vaadin-components/src/Rendered.js';
import { EpoCustomComponent } from './EpoCustomElement.js';
import '@epo/epo-dropdown';


export class EpoDropdown extends Rendered(EpoCustomComponent('epo-dropdown')) {

  _createRenderContainer() {
    return document.createElement('epo-list-box');
  }
}
