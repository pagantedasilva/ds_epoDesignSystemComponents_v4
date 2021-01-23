export const exampleData = [
	{
		key: '0',
		data: { name: 'Applications', size: '100kb', type: 'Folder' },
		children: [
			{
				key: '0-0',
				data: { name: 'React', size: '25kb', type: 'Folder' },
				children: [
					{ key: '0-0-0', data: { name: 'react.app', size: '10kb', type: 'Application' }, children: [] },
					{ key: '0-0-1', data: { name: 'native.app', size: '10kb', type: 'Application' }, children: [] },
					{ key: '0-0-2', data: { name: 'mobile.app', size: '5kb', type: 'Application' }, children: [] },
				],
			},
			{ key: '0-1', data: { name: 'editor.app', size: '25kb', type: 'Application' }, children: [] },
			{ key: '0-2', data: { name: 'settings.app', size: '50kb', type: 'Application' }, children: [] },
		],
	},
	{
		key: '1',
		data: { name: 'Cloud', size: '20kb', type: 'Folder' },
		children: [
			{ key: '1-0', data: { name: 'backup-1.zip', size: '10kb', type: 'Zip' }, children: [] },
			{ key: '1-1', data: { name: 'backup-2.zip', size: '10kb', type: 'Zip' }, children: [] },
		],
	},
	{
		key: '2',
		data: { name: 'Desktop', size: '150kb', type: 'Folder' },
		children: [
			{ key: '2-0', data: { name: 'note-meeting.txt', size: '50kb', type: 'Text' }, children: [] },
			{ key: '2-1', data: { name: 'note-todo.txt', size: '100kb', type: 'Text' }, children: [] },
		],
	},
	{
		key: '3',
		data: { name: 'Documents', size: '75kb', type: 'Folder' },
		children: [
			{
				key: '3-0',
				data: { name: 'Work', size: '55kb', type: 'Folder' },
				children: [
					{ key: '3-0-0', data: { name: 'Expenses.doc', size: '30kb', type: 'Document' }, children: [] },
					{ key: '3-0-1', data: { name: 'Resume.doc', size: '25kb', type: 'Resume' }, children: [] },
				],
			},
			{
				key: '3-1',
				data: { name: 'Home', size: '20kb', type: 'Folder' },
				children: [{ key: '3-1-0', data: { name: 'Invoices', size: '20kb', type: 'Text' }, children: [] }],
			},
		],
	},
	{
		key: '4',
		data: { name: 'Downloads', size: '25kb', type: 'Folder' },
		children: [
			{
				key: '4-0',
				data: { name: 'Spanish', size: '10kb', type: 'Folder' },
				children: [
					{ key: '4-0-0', data: { name: 'tutorial-a1.txt', size: '5kb', type: 'Text' }, children: [] },
					{ key: '4-0-1', data: { name: 'tutorial-a2.txt', size: '5kb', type: 'Text' }, children: [] },
				],
			},
			{
				key: '4-1',
				data: { name: 'Travel', size: '15kb', type: 'Text' },
				children: [
					{ key: '4-1-0', data: { name: 'Hotel.pdf', size: '10kb', type: 'PDF' }, children: [] },
					{ key: '4-1-1', data: { name: 'Flight.pdf', size: '5kb', type: 'PDF' }, children: [] },
				],
			},
		],
	},
	{
		key: '5',
		data: { name: 'Main', size: '50kb', type: 'Folder' },
		children: [
			{ key: '5-0', data: { name: 'bin', size: '50kb', type: 'Link' }, children: [] },
			{ key: '5-1', data: { name: 'etc', size: '100kb', type: 'Link' }, children: [] },
			{ key: '5-2', data: { name: 'var', size: '100kb', type: 'Link' }, children: [] },
		],
	},
	{
		key: '6',
		data: { name: 'Other', size: '5kb', type: 'Folder' },
		children: [
			{ key: '6-0', data: { name: 'todo.txt', size: '3kb', type: 'Text' }, children: [] },
			{ key: '6-1', data: { name: 'logo.png', size: '2kb', type: 'Picture' }, children: [] },
		],
	},
	{
		key: '7',
		data: { name: 'Pictures', size: '150kb', type: 'Folder' },
		children: [
			{ key: '7-0', data: { name: 'barcelona.jpg', size: '90kb', type: 'Picture' }, children: [] },
			{ key: '7-1', data: { name: 'primeng.png', size: '30kb', type: 'Picture' }, children: [] },
			{ key: '7-2', data: { name: 'prime.jpg', size: '30kb', type: 'Picture' }, children: [] },
		],
	},
	{
		key: '8',
		data: { name: 'Videos', size: '1500kb', type: 'Folder' },
		children: [
			{ key: '8-0', data: { name: 'primefaces.mkv', size: '1000kb', type: 'Video' }, children: [] },
			{ key: '8-1', data: { name: 'intro.avi', size: '500kb', type: 'Video' }, children: [] },
		],
	},
];

export const exampleData2 = [
	{
		key: '0',
		data: {
			brand: 'Bliss',
			lastYearSale: '51%',
			thisYearSale: '40%',
			lastYearProfit: '$54,406.00',
			thisYearProfit: '$43,342',
		},
		children: [
			{
				key: '0-0',
				data: {
					brand: 'Product A',
					lastYearSale: '25%',
					thisYearSale: '20%',
					lastYearProfit: '$34,406.00',
					thisYearProfit: '$23,342',
				},
				children: [
					{
						key: '0-0-0',
						data: {
							brand: 'Product A-1',
							lastYearSale: '20%',
							thisYearSale: '10%',
							lastYearProfit: '$24,406.00',
							thisYearProfit: '$13,342',
						}, children: [],
					},
					{
						key: '0-0-1',
						data: {
							brand: 'Product A-2',
							lastYearSale: '5%',
							thisYearSale: '10%',
							lastYearProfit: '$10,000.00',
							thisYearProfit: '$10,000',
						}, children: [],
					},
				],
			},
			{
				key: '0-1',
				data: {
					brand: 'Product B',
					lastYearSale: '26%',
					thisYearSale: '20%',
					lastYearProfit: '$24,000.00',
					thisYearProfit: '$23,000',
				}, children: [],
			},
		],
	},
	{
		key: '1',
		data: {
			brand: 'Fate',
			lastYearSale: '83%',
			thisYearSale: '96%',
			lastYearProfit: '$423,132',
			thisYearProfit: '$312,122',
		},
		children: [
			{
				key: '1-0',
				data: {
					brand: 'Product X',
					lastYearSale: '50%',
					thisYearSale: '40%',
					lastYearProfit: '$223,132',
					thisYearProfit: '$156,061',
				}, children: [],
			},
			{
				key: '1-1',
				data: {
					brand: 'Product Y',
					lastYearSale: '33%',
					thisYearSale: '56%',
					lastYearProfit: '$200,000',
					thisYearProfit: '$156,061',
				}, children: [],
			},
		],
	},
	{
		key: '2',
		data: {
			brand: 'Ruby',
			lastYearSale: '38%',
			thisYearSale: '5%',
			lastYearProfit: '$12,321',
			thisYearProfit: '$8,500',
		},
		children: [
			{
				key: '2-0',
				data: {
					brand: 'Product M',
					lastYearSale: '18%',
					thisYearSale: '2%',
					lastYearProfit: '$10,300',
					thisYearProfit: '$5,500',
				}, children: [],
			},
			{
				key: '2-1',
				data: {
					brand: 'Product N',
					lastYearSale: '20%',
					thisYearSale: '3%',
					lastYearProfit: '$2,021',
					thisYearProfit: '$3,000',
				}, children: [],
			},
		],
	},
	{
		key: '3',
		data: {
			brand: 'Sky',
			lastYearSale: '49%',
			thisYearSale: '22%',
			lastYearProfit: '$745,232',
			thisYearProfit: '$650,323',
		},
		children: [
			{
				key: '3-0',
				data: {
					brand: 'Product P',
					lastYearSale: '20%',
					thisYearSale: '16%',
					lastYearProfit: '$345,232',
					thisYearProfit: '$350,000',
				}, children: [],
			},
			{
				key: '3-1',
				data: {
					brand: 'Product R',
					lastYearSale: '29%',
					thisYearSale: '6%',
					lastYearProfit: '$400,009',
					thisYearProfit: '$300,323',
				}, children: [],
			},
		],
	},
	{
		key: '4',
		data: {
			brand: 'Comfort',
			lastYearSale: '17%',
			thisYearSale: '79%',
			lastYearProfit: '$643,242',
			thisYearProfit: '500,332',
		},
		children: [
			{
				key: '4-0',
				data: {
					brand: 'Product S',
					lastYearSale: '10%',
					thisYearSale: '40%',
					lastYearProfit: '$243,242',
					thisYearProfit: '$100,000',
				}, children: [],
			},
			{
				key: '4-1',
				data: {
					brand: 'Product T',
					lastYearSale: '7%',
					thisYearSale: '39%',
					lastYearProfit: '$400,00',
					thisYearProfit: '$400,332',
				}, children: [],
			},
		],
	},
	{
		key: '5',
		data: {
			brand: 'Merit',
			lastYearSale: '52%',
			thisYearSale: ' 65%',
			lastYearProfit: '$421,132',
			thisYearProfit: '$150,005',
		},
		children: [
			{
				key: '5-0',
				data: {
					brand: 'Product L',
					lastYearSale: '20%',
					thisYearSale: '40%',
					lastYearProfit: '$121,132',
					thisYearProfit: '$100,000',
				}, children: [],
			},
			{
				key: '5-1',
				data: {
					brand: 'Product G',
					lastYearSale: '32%',
					thisYearSale: '25%',
					lastYearProfit: '$300,000',
					thisYearProfit: '$50,005',
				}, children: [],
			},
		],
	},
	{
		key: '6',
		data: {
			brand: 'Violet',
			lastYearSale: '82%',
			thisYearSale: '12%',
			lastYearProfit: '$131,211',
			thisYearProfit: '$100,214',
		},
		children: [
			{
				key: '6-0',
				data: {
					brand: 'Product SH1',
					lastYearSale: '30%',
					thisYearSale: '6%',
					lastYearProfit: '$101,211',
					thisYearProfit: '$30,214',
				}, children: [],
			},
			{
				key: '6-1',
				data: {
					brand: 'Product SH2',
					lastYearSale: '52%',
					thisYearSale: '6%',
					lastYearProfit: '$30,000',
					thisYearProfit: '$70,000',
				}, children: [],
			},
		],
	},
	{
		key: '7',
		data: {
			brand: 'Dulce',
			lastYearSale: '44%',
			thisYearSale: '45%',
			lastYearProfit: '$66,442',
			thisYearProfit: '$53,322',
		},
		children: [
			{
				key: '7-0',
				data: {
					brand: 'Product PN1',
					lastYearSale: '22%',
					thisYearSale: '25%',
					lastYearProfit: '$33,221',
					thisYearProfit: '$20,000',
				}, children: [],
			},
			{
				key: '7-1',
				data: {
					brand: 'Product PN2',
					lastYearSale: '22%',
					thisYearSale: '25%',
					lastYearProfit: '$33,221',
					thisYearProfit: '$33,322',
				}, children: [],
			},
		],
	},
	{
		key: '8',
		data: {
			brand: 'Solace',
			lastYearSale: '90%',
			thisYearSale: '56%',
			lastYearProfit: '$765,442',
			thisYearProfit: '$296,232',
		},
		children: [
			{
				key: '8-0',
				data: {
					brand: 'Product HT1',
					lastYearSale: '60%',
					thisYearSale: '36%',
					lastYearProfit: '$465,000',
					thisYearProfit: '$150,653',
				}, children: [],
			},
			{
				key: '8-1',
				data: {
					brand: 'Product HT2',
					lastYearSale: '30%',
					thisYearSale: '20%',
					lastYearProfit: '$300,442',
					thisYearProfit: '$145,579',
				}, children: [],
			},
		],
	},
	{
		key: '9',
		data: {
			brand: 'Essence',
			lastYearSale: '75%',
			thisYearSale: '54%',
			lastYearProfit: '$21,212',
			thisYearProfit: '$12,533',
		},
		children: [
			{
				key: '9-0',
				data: {
					brand: 'Product TS1',
					lastYearSale: '50%',
					thisYearSale: '34%',
					lastYearProfit: '$11,000',
					thisYearProfit: '$8,562',
				}, children: [],
			},
			{
				key: '9-1',
				data: {
					brand: 'Product TS2',
					lastYearSale: '25%',
					thisYearSale: '20%',
					lastYearProfit: '$11,212',
					thisYearProfit: '$3,971',
				}, children: [],
			},
		],
	},
];