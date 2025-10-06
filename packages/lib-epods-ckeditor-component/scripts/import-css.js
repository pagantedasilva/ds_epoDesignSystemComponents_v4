const fs = require('fs').promises;
const path = require('path');

const cssFolder = path.join(__dirname, '../node_modules/@epo/epods-react-components/lib/CSS');
const outputFolder = path.join(__dirname, '../scripts/lib');
const outputFile = path.join(outputFolder, 'ds-css.js');

const reactComponentCSS = new Set([
  'color-palette.min',
  'fontface-epoicons.min',
  'reset.min',
  'sizing.min',
  'theme-light.min',
  'typography.min',
  'iconography.min',
  'utilities.min',
  'components-baseui.min',
  'fontface-neutral-b64.min',
]);

// Function to replace sequences that might be misinterpreted as octal with Unicode escape sequences
function replacePotentialOctal(str) {
  // Match backslashes followed by one to three digits (potential octal escape sequences)
  return str.replace(/\\([0-7]{1,3})/g, (match, p1) => {
    // Convert the octal sequence to Unicode
    const unicodeChar = `\\u00${p1.padStart(3, '0')}`;
    return unicodeChar; // Return the Unicode representation
  });
}

async function importCSS() {
  try {
    // Ensure the output folder exists
    await fs.mkdir(outputFolder, { recursive: true });

    // Check if the CSS folder exists
    try {
      await fs.access(cssFolder); // Check if the folder is accessible
    } catch (err) {
      throw new Error(
        `Folder '${cssFolder}' does not exist. Please build & install the components before running this script.`
      );
    }

    const cssFiles = await fs.readdir(cssFolder);
    let dsStyles = '';

    for (const file of cssFiles) {
      if (file.endsWith('.css') && reactComponentCSS.has(path.parse(file).name)) {
        const cssContent = await fs.readFile(path.join(cssFolder, file), 'utf8');
        dsStyles += cssContent;
      }
    }

    const safeStyles = replacePotentialOctal(dsStyles);

    // Write the compiled CSS to the output file
    const outputContent = `module.exports = { dsStyles: \`${safeStyles}\` }`;
    await fs.writeFile(outputFile, outputContent);
    console.log('CSS files imported successfully.');
  } catch (error) {
    console.error('Error:', error.message);
  }
}

importCSS();
