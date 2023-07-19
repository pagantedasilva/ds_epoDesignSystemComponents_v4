const fs = require('fs');
const path = require('path');

function copyFolderRecursiveSync(source, destination) {
	const files = fs.readdirSync(source);
	fs.mkdirSync(destination, { recursive: true });

	for (const file of files) {
		const sourcePath = path.join(source, file);
		const destinationPath = path.join(destination, file);

		if (fs.statSync(sourcePath).isDirectory()) {
			copyFolderRecursiveSync(sourcePath, destinationPath);
		} else {
			fs.copyFileSync(sourcePath, destinationPath);
		}
	}
}

const sourcePath = path.resolve(__dirname, 'dist');
const destinationPath = path.resolve(__dirname, '..', 'lib-epods-ckeditor-component', 'dist');

console.log(sourcePath);
console.log(destinationPath);

copyFolderRecursiveSync(sourcePath, destinationPath);
