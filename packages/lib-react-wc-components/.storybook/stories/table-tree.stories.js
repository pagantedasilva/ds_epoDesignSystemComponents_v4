// import { text } from '@storybook/addon-knobs';
export default { title: 'Table Tree' };

const TreeTableData = [
	{
		name: 'F23Q1/00',
		customTag: { color: 'green', value: 10 },
		number: '100',
		items: [
			{
				name: 'Search',
				customTag: { color: 'red', value: 8 },
				number: '200',
				items: [],
				onClick: function() {
					alert('click Search!');
				},
			},
			{
				name: 'History',
				number: '100',
				items: [
					{
						name: 'Non unity',
						customTag: { color: 'red', value: 2 },
						number: '250',
						items: [],
						onClick: function() {
							alert('click Non unity!');
						},
					},
					{
						name: 'Other',
						customTag: { color: 'red', value: 1 },
						number: '100',
						items: [],
						onClick: function() {
							alert('click Other!');
						},
					},
				],
			},
		],
	},
	{
		name: 'F23R2/00',
		number: '100',
		items: [],
		onClick: function() {
			alert('click F23R2/00!');
		},
	},
	{
		name: 'F23Q2/00',
		customTag: { color: 'green', value: 5 },
		number: '100',
		items: [],
		onClick: function() {
			alert('click F23R2/00!');
		},
	},
	{
		name: 'F23R1/00',
		customTag: { color: 'red', value: 3 },
		number: '100',
		items: [
			{
				name: 'Search',
				customTag: { color: 'red', value: 6 },
				number: '100',
				items: [],
				onClick: function() {
					alert('click Search!');
				},
			},
			{
				name: 'History',
				customTag: { color: 'red', value: 2 },
				number: '100',
				items: [],
				onClick: function() {
					alert('click History!');
				},
			},
		],
	},
];

export const tableTree = () => {
	function init() {
		const tt = document.getElementById('tt');
		// tt.addEventListener('click', doSomething);
		tt.headers = {
			items: ['name', 'customTag', 'number'],
			sizes: '200px calc(100% - 250px) 50px',
		};
		tt.data = TreeTableData;
	}
	customElements.whenDefined('epo-table-tree').then(() => {
		init();
	});
	return '<epo-table-tree id="tt"></epo-table-tree>';
};
