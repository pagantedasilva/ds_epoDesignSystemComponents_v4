const { readFile, writeFile, mkdir } = require('fs/promises');
const { join } = require('path');

const decodedEditor = '${decodeURIComponent(encodedEditor)}';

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
</head>
<body>
    <h1>Classic editor</h1>
    <div id="editor"><p>This is some sample content.</p></div>
    <script>
        CKSource
            .create( document.querySelector( '#editor' ) )
    </script>
</body>
</html>
\`
}
`;
const libDir = join(process.cwd(), 'src', 'lib');
mkdir(libDir, { recursive: true })
	.then(() => readFile(join(process.cwd(), '_build', 'ckeditor.js'), 'utf-8'))
	.then(file => encodeURIComponent(file))
	.then(encodedFile => exportHTML(encodedFile))
	.then(exportedHTML => writeFile(join(libDir, 'ckeditor.js'), exportedHTML))
	.catch(err => console.log(err));
