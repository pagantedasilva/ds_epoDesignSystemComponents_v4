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

	console.info(`Copied folder: ${source} to ${destination}`);
}

const sourcePath = path.resolve(__dirname, '..', './lib');
const destinationPath = path.resolve(
	__dirname,
	'..',
	'..',
	'lib-epods-react-components',
	'src',
	'Components',
	'Editor',
	'lib',
);

copyFolderRecursiveSync(sourcePath, destinationPath);
