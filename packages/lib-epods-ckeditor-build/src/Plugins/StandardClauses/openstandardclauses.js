import Command from '@ckeditor/ckeditor5-core/src/command';

export default class OpenStandardClauses extends Command {
  execute(id) {
    this.editor.model.change((writer) => {
      this.editor.model.insertContent(writer.createElement('standardClauses', { id }));
    });
  }

  refresh() {
    const model = this.editor.model;
    const selection = model.document.selection;
    const allowedIn = model.schema.findAllowedParent(selection.getFirstPosition(), 'standardClauses');
    this.isEnabled = allowedIn !== null;
  }
}
