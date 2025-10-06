// This function removes the [lang] attribute from content pasted from MS Office.
// The attribute caused all text to appear in italic due to CSS rules targeting span[lang].

export default function RemoveLangAttributePlugin(editor) {
  editor.plugins.get('ClipboardPipeline').on('inputTransformation', (evt, data) => {
    const viewFragment = data.content;

    editor.editing.view.change((writer) => {
      const removeLangRecursively = (element) => {
        if (element.is && element.is('element') && element.hasAttribute('lang')) {
          writer.removeAttribute('lang', element);
        }

        if (typeof element.getChildren === 'function') {
          const children = element.getChildren();
          for (const child of children) {
            removeLangRecursively(child);
          }
        }
      };

      const topLevelChildren = viewFragment.getChildren();
      for (const child of topLevelChildren) {
        removeLangRecursively(child);
      }
    });
  });
}
