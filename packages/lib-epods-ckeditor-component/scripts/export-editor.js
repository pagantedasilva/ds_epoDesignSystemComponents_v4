const { readFile, writeFile, mkdir } = require('fs/promises');
const { join } = require('path');
const decodedEditor = '${decodeURIComponent(encodedEditor)}';
const { dsStyles } = require('./lib/ds-css');

const exportHTML = (encodedEditor) => `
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
    <style>
        body {
            margin: 0px;
            height: fit-content;
        }
        .ck-editor__editable_inline::-webkit-scrollbar-thumb {
            border: 4px solid transparent;
        }
    </style>
</head>
<body>
    <div id="epods-epo-editor" data-epo="epo-editor" class="light">
      <div id="editor"></div>
    </div>
    <script>
        function init(config, data, onReady, onChange, onFocus, onBlur, onError, disabled, editorLock) {
            CKSource.Editor
                .create(document.querySelector('#editor'), config)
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
                    errorHandler(error, {
                        phase: 'initialization',
                        willEditorRestart: false
                    })
                });
        }
        
        function resizeIframe(iframe, minHeight, maxHeight) {
            if (iframe) {
                const resizeObserver = new ResizeObserver((entries) => {
                    const textEditorBody = iframe.contentWindow.document.getElementsByClassName('ck-editor__editable_inline')[0];
                    if(textEditorBody) {
                        textEditorBody.style.maxHeight = maxHeight;
                        textEditorBody.style.minHeight = minHeight;
                    }
                    iframe.style.height = iframe.contentWindow.document.getElementById('epods-epo-editor').scrollHeight + 'px';
                });
                resizeObserver.observe(iframe.contentWindow.document.body);
            }
        }
        function themeChange(isDarkMode, iframe) {
            if(iframe) {
                let theme = 'light';
                if (isDarkMode) {
                    theme = 'dark';
                }
                iframe.contentWindow.document.getElementById('epods-epo-editor').className = theme;
            }
        }
        function setErrorState(error, iframe) {
            if(iframe) {
                let theme = '';
                if (error) {
                    theme = 'error';
                }
                iframe.contentWindow.document.getElementById('epods-epo-editor').className = theme;
            }
        }
    </script>
</body>
</html>
\`
}
`;

const libDir = join(process.cwd(), 'src', 'Components', 'Editor', 'lib');
mkdir(libDir, { recursive: true })
  .then(() => readFile(join(process.cwd(), 'dist', 'index.js'), 'utf-8'))
  .then((file) => encodeURIComponent(file))
  .then((encodedFile) => exportHTML(encodedFile))
  .then((exportedHTML) => writeFile(join(libDir, 'ckeditor.js'), exportedHTML))
  .catch((err) => console.log(err));
