const { defaults } = require('jest-config');

module.exports = {
	preset: 'ts-jest',
	testEnvironment: 'node',
	transform: {
		'^.+\\.(js?)$': 'babel-jest',
	},
	//mapCoverage: true,
	testPathIgnorePatterns: ['/node_modules/', '/lib/', '/src/Utilities'],
	testRegex: '(/test/.*|\\.(test|spec))\\.(ts|tsx|js)$',
	// moduleFileExtensions: ['ts', 'tsx', 'js', 'json'],
	moduleFileExtensions: [...defaults.moduleFileExtensions, 'ts', 'tsx'],
	// testMatch: ['**/__tests__/**/*.(unit|snapshot).test.ts?(x)'],
	// testMatch: ["**/*.steps.js"],
	moduleNameMapper: {
		'^.+\\.(css|less|scss)$': 'ts-jest',
		'\\.(jpg|jpeg|png|gif|eot|otf|webp|svg|ttf|woff|woff2|mp4|webm|wav|mp3|m4a|aac|oga)$':
			'<rootDir>/__mocks__/fileMock.ts',
		'^.+\\.(css|less|scss)$': 'identity-obj-proxy',
	},
	setupFilesAfterEnv: ['<rootDir>setupTests.ts'],
	snapshotSerializers: ['enzyme-to-json/serializer'],
	collectCoverageFrom: [
		'src/Components/**',
		/**
		 * IGNORED FILES
		 */
		// Config / Mock / storybook / Misc
		'!src/Components/**/*.json',
		'!src/Components/**/*.stories.{js,jsx,ts,tsx}',
		'!src/Components/**/MockData',
		'!src/Components/**/__test__/**',
		'!src/Components/**/base/*.{js,jsx,ts,tsx}',
		'!src/Components/**/doc.{js,jsx,ts,tsx}',
		'!src/Components/**/exampleData.tsx',
		'!src/Components/**/features/**',
		'!src/Components/**/statefulView.{js,jsx,ts,tsx}',
		'!src/Components/**/storybook/**',
		'!src/Components/**/styles.{js,jsx,ts,tsx}',
		'!src/Components/**/types.{js,jsx,ts,tsx}',
		'!src/Components/**/utils.{js,jsx,ts,tsx}',
		'!src/Components/Plugins/**/MockData',
		'!src/Components/Plugins/index.tsx',
		'!src/Components/index.tsx',
		// To be reviewed
		'!src/Components/Context-menu/**',
		'!src/Components/Contextmenu-next/**',
		'!src/Components/Dropdown-panel/**',
		'!src/Components/External-panel/**',
		'!src/Components/Filter/**',
		'!src/Components/Flexlayout/**',
		'!src/Components/Numbered-steps/**',
		'!src/Components/Patterns/**',
		'!src/Components/Progress-steps/**',
		'!src/Components/Shell/**',
		'!src/Components/Step/**',
		'!src/Components/Toolbar/**',
		// PrimeReact components
		'!src/Components/Column-group/**',
		'!src/Components/Column/**',
		'!src/Components/Row/**',
		// Experimental components
		'!src/Components/Accordion/**',
		'!src/Components/AppSwitcher/**',
		'!src/Components/Calendar-base/**',
		'!src/Components/Drag-and-drop/**',
		'!src/Components/Editor/**',
		// Legacy components (unmaintained)
		'!src/Components/SidebarLegacy/**',
		// Not final (Changing requirements)
		'!src/Components/Timeline-v2/**',
	],
	// coverageThreshold: {
	// 	global: {
	// 		//For example, with the following configuration jest will fail if there is less than 80% branch,
	// 		//line, and function coverage, or if there are more than 10 uncovered statements:
	// 		branches: 80,
	// 		functions: 80,
	// 		lines: 80,
	// 		statements: -10,
	// 	},
	// },
	reporters: [
		'default',
		[
			'../../node_modules/jest-html-reporter',
			{
				dateFormat: 'dd-mm-yyyy HH:MM:ss',
				outputPath: 'test_results/jest-tests-report.html',
				pageTitle: 'Jest Unit Tests Report',
				sort: 'titleAsc',
			},
		],
	],
};
