const fs = require('fs');
const path = require('path');

function copyFile(sourcePath, destinationPath) {
	createFolder(path.dirname(destinationPath));

	try {
		fs.copyFileSync(sourcePath, destinationPath);
		console.info(`Copied file: ${sourcePath} to ${destinationPath}`);
	} catch (error) {
		console.error(`Error copying file: ${sourcePath}`);
		console.error(error);
	}
}

function createFolder(folderPath) {
	if (!fs.existsSync(folderPath)) {
		fs.mkdirSync(folderPath, { recursive: true });
		console.info(`Created folder: ${folderPath}`);
	}
}

const sourcePath = path.resolve(__dirname, '..', '..', 'lib-epods-ckeditor-build', 'dist', 'index.js');
const destinationPath = path.resolve(__dirname, '..', 'src', 'build', 'ckeditor.js');

// const sourcePath = path.resolve(__dirname, '..', 'node_modules', '@epo', 'epods-ckeditor-build', 'dist', 'index.js');
// const destinationPath = path.resolve(__dirname, '..', 'src', 'build', 'ckeditor.js');

copyFile(sourcePath, destinationPath);
