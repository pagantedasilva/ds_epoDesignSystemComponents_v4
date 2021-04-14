module.exports = {
	preset: 'ts-jest',
	testEnvironment: 'node',
	 transform: {
	 	"^.+\\.(js?)$": "babel-jest",
		 //"\\.js$": "/node_modules/babel-jest",
		 //"^.+\\.jsx?$": "babel-jest"
	},

	//mapCoverage: true,
	
	testPathIgnorePatterns: [
		"/node_modules/",
		"/lib/",
		"epo-designsystem-components/packages/lib-epods-react-components-beta/src/Utilities"
	],
	testRegex: "(/test/.*|\\.(test|spec))\\.(ts|tsx|js)$",
	moduleFileExtensions: [
		"ts",
		"tsx",
		"js",
		"json"
	],
	// moduleFileExtensions: [...defaults.moduleFileExtensions, 'ts', 'tsx'],
	// testMatch: ['**/__tests__/**/*.(unit|snapshot).test.ts?(x)'],
	// testMatch: ["**/*.steps.js"],
	moduleNameMapper: {
		 "^.+\\.(css|less|scss)$": "ts-jest",
		 '\\.(jpg|jpeg|png|gif|eot|otf|webp|svg|ttf|woff|woff2|mp4|webm|wav|mp3|m4a|aac|oga)$': '<rootDir>/__mocks__/fileMock.ts',
		 '^.+\\.(css|less|scss)$': 'identity-obj-proxy',
	},
	setupFilesAfterEnv: ['<rootDir>setupTests.ts'],
	snapshotSerializers: ['enzyme-to-json/serializer'],
	collectCoverageFrom: [
		'src/**/**/*.test.ts?(x)',
		'src/**/Badge/**/*.test.js',
		'!src/index.ts',
		'!src/custom.d.ts',
		'!src/types/**',
		'!lib/**',
		'<rootDir>/src/Components/**/__test__/*.{js,jsx,ts,tsx}',
		'!**/node_modules/**',
		'!**/*.stories.{js,jsx,ts,tsx}'
	],
	coverageThreshold: {
		global: {
			//For example, with the following configuration jest will fail if there is less than 80% branch,
			//line, and function coverage, or if there are more than 10 uncovered statements:
			branches: 80,
			functions: 80,
			lines: 80,
			statements: -10,
		},
	},
};
