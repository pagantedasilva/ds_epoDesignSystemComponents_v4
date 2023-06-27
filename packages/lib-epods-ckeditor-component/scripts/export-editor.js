const { readFile, writeFile, mkdir } = require('fs/promises');
const { join } = require('path');
const decodedEditor = '${decodeURIComponent(encodedEditor)}';
const { dsStyles } = require('./assets/ds-css');

const exportHTML = encodedEditor => `
const encodedEditor ="${encodedEditor}";

export default function() {
return \` 
<html>
<head>
    <meta charset="UTF-8">
    <script>
    ${decodedEditor}
    </script>
    <style>
   ${dsStyles}
    </style>
</head>
<body>
    <div data-epo="epo-editor">
      <div id="editor"></div>
    </div>
    <script>
    function init(config, data, onReady, onChange, onFocus, onBlur, onError, disabled, editorLock) {
        CKSource.Editor
            .create( document.querySelector( '#editor' ), config )
            .then(editor => {
                if (disabled) {
                    editor.enableReadOnlyMode(editorLock);
                }
                editor.setData(data);
                                
                editor.model.document.on('change:data', (evt) => {
                    onChange(evt, editor)
                });
                
                editor.editing.view.document.on('focus', (evt) => {
                   onFocus(evt, editor)
                });
                
                editor.editing.view.document.on('blur', (evt) => {
                   onBlur(evt, editor)
                });
                
                setTimeout(() => {
                    onReady(editor);
                })
            })
            .catch(error => {
                const errorHandler = onError || console.error;
                errorHandler(error, { phase: 'initialization', willEditorRestart: false } )
            });       
    }
    </script>
</body>
</html>
\`
}
`;
const libDir = join(process.cwd(), 'src', 'Components', 'Editor', 'lib');
mkdir(libDir, { recursive: true })
	.then(() => readFile(join(process.cwd(), 'src', 'build', 'ckeditor.js'), 'utf-8'))
	.then(file => encodeURIComponent(file))
	.then(encodedFile => exportHTML(encodedFile))
	.then(exportedHTML => writeFile(join(libDir, 'ckeditor.js'), exportedHTML))
	.catch(err => console.log(err));
