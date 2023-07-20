const fs = require('fs');
const { join } = require('path');

function replaceStringInFile(filePath, searchString, replacementString) {
	fs.readFile(filePath, 'utf8', (err, data) => {
		if (err) {
			console.error(`Error reading file ${filePath}:`, err);
			return;
		}

		const updatedData = data.replace(new RegExp(searchString, 'g'), replacementString);

		fs.writeFile(filePath, updatedData, 'utf8', err => {
			if (err) {
				console.error(`Error writing to file ${filePath}:`, err);
				return;
			}
			console.log(
				`Successfully replaced all occurrences of "${searchString}" with "${replacementString}" in ${filePath}.`,
			);
		});
	});
}

// Rollup
const rollupFilePath = join(process.cwd(), 'lib-epods-react-components', 'config-files', 'rollup.barrel.ts');
const rollupSearchString = "// 'src/Components/Editor/index.tsx',";
const rollupReplacementString = "'src/Components/Editor/index.tsx',";

// index
const indexFilePath = join(process.cwd(), 'lib-epods-react-components', 'src', 'Components', 'index.tsx');
const indexSearchString = "// export { Editor } from './Editor'";
const indexReplacementString = "export { Editor } from './Editor'";

replaceStringInFile(rollupFilePath, rollupSearchString, rollupReplacementString);
replaceStringInFile(indexFilePath, indexSearchString, indexReplacementString);
