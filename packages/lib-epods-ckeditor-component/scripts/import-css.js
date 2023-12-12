const fs = require('fs');
const path = require('path');

// Path to folders (from root)
const cssFolder = '../lib-epods-react-components/lib/CSS';
const outputFile = 'scripts/assets/ds-css.js';

// CSS needed for CKEditor
const reactComponentCSS = new Set([
	'color-palette.min',
	'components-baseui.min',
	'components-primereact.min',
	'components.min',
	'fontface-corporate.min',
	'fontface-epoicons-full.min',
	'fontface-neutral.min',
	'grid.min',
	'iconography-full.min',
	'sizing.min',
	'theme-dark.min',
	'theme-light.min',
	'typography.min',
	'utilities-responsive.min',
	'utilities.min',
]);

// Function to read all CSS files and concatenate them
function importCSS() {
	try {
		// Check if the CSS folder exists
		if (!fs.existsSync(cssFolder)) {
			throw new Error(
				`Folder '${cssFolder}' does not exist. Please build the components before running this script.`,
			);
		}

		const cssFiles = fs.readdirSync(cssFolder);
		let dsStyles = '';

		cssFiles.forEach(file => {
			if (file.endsWith('.css') && reactComponentCSS.has(path.parse(file).name)) {
				const cssContent = fs.readFileSync(path.join(cssFolder, file), 'utf8');
				dsStyles += cssContent;
			}
		});

		// Write the compiled CSS to the output file
		const outputContent = `module.exports = {
            dsStyles: \`${dsStyles}\`
          }`;

		fs.writeFileSync(outputFile, outputContent);
		console.log('CSS files imported successfully.');
	} catch (error) {
		console.error('Error:', error.message);
	}
}

importCSS();
