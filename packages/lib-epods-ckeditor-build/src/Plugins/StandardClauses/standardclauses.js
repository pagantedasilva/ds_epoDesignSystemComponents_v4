import Plugin from '@ckeditor/ckeditor5-core/src/plugin';
import OpenStandardClauses from './openstandardclauses';
import StandardClausesUI from './standardclausesui';

export default class StandardClauses extends Plugin {
  static get requires() {
    return [OpenStandardClauses, StandardClausesUI];
  }
}
