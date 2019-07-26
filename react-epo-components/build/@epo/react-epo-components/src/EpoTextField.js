import { EpoCustomComponent } from './EpoCustomElement.js';
import '@epo/epo-text-field';
import '@epo/epo-text-field/epo-text-area';
import '@epo/epo-text-field/epo-password-field';

export class EpoTextField extends EpoCustomComponent('epo-text-field') {}

export class EpoTextArea extends EpoCustomComponent('epo-text-area') {}

export class EpoPasswordField extends EpoCustomComponent('epo-password-field') {}
