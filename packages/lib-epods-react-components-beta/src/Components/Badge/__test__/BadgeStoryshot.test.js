//import * as initStoryshots from '@storybook/addon-storyshots';
import initStoryshots from '@storybook/addon-storyshots';
//import * as snapshotWithOptions from '@storybook/addon-storyshots';

//initStoryshots(/* config options */);

initStoryshots({
	/* config options */
});

describe('Badge storyshot tests', () => {
	test('should take storyshot', () => {

	});
});



/*test('Snapshot Badge story', (snapshotWithOptions(story)) => {
	createNodeMock: (element: any) => {
		if (story.name == 'badge') {
			return null;
		}
		return element;
	},
});*/

/*
test: snapshotWithOptions(story => ({
	createNodeMock: element => {
		if (story.name == 'foobar') {
			return null;
		}
		return element;
	},
})),
*/
