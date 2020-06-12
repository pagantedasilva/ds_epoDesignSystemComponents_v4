// import { text } from '@storybook/addon-knobs';

export default { title: 'Tag' };

export const closeableTag = () =>
	`<h2>&nbsp;&nbsp;&nbsp;Closeable Tag</h2>
    <hr />
    <epo-tag id="tag0" type="light" closeable> neutral</epo-tag>
    <epo-tag type="solid" closeable> neutral</epo-tag>
    <epo-tag type="outlined" closeable> neutral</epo-tag>`;


export const nonCloseableTag = () =>
	`<h2>&nbsp;&nbsp;&nbsp;Non CloseableTag</h2>
    <hr />
    <epo-tag id="tag1" type="light">neutral</epo-tag>
    <epo-tag id="tag2" type="solid">neutral</epo-tag>
    <epo-tag id="tag3" type="outlined"> neutral</epo-tag>`;

export const redBadgesTag = () =>
	`<h2>&nbsp;&nbsp;&nbsp;Red Badges Tag</h2>
    <hr />
    <epo-tag id="tag4" type="solid" number-red="true">5</epo-tag>
    <epo-tag id="tag5" type="solid" number-red="true">20</epo-tag>
    <epo-tag id="tag6" type="solid" number-red="true">100</epo-tag>`;

export const greenBadgesTag = () =>
	`<h2>&nbsp;&nbsp;&nbsp;Green Badges Tag</h2>
    <hr />
    <epo-tag id="tag7" type="solid" number-green="true">5</epo-tag>
    <epo-tag id="tag8" type="solid" number-green="true">20</epo-tag>
    <epo-tag  number-green="true" text="100"></epo-tag>`;
