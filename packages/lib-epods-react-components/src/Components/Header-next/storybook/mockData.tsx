import { UserData } from '../types';

const projects = [
	{
		id: 1,
		label: 'Ansera',
		icon: '',
		url: '',
	},
	{ id: 2, label: 'Added matter check', icon: '', url: '' },
	{ id: 3, label: 'eDrex', icon: '', url: '' },
	{ id: 4, label: 'Single Legal Source', icon: '', url: '' },
	{ id: 5, label: 'DFR', icon: '', url: '' },
	{ id: 6, label: 'OPUS', icon: '', url: '' },
	{ id: 7, label: 'Task manager', icon: '', url: '' },
	{ id: 8, label: 'Intranet', icon: '', url: '' },
];

const newArraySplice = (array: any[], start: number, elementNum: number) => {
	array.splice(start, elementNum);
	return array;
};

export const userData: UserData[] = [
	{
		userId: '1',
		userName: 'Pedro Agante Da Silva',
		allProjects: projects,
		highlightedProjects: [],
	},
	{
		userId: '2',
		userName: 'Manuel Calvo Catalan',
		allProjects: projects,
		highlightedProjects: [],
	},
	{
		userId: '3',
		userName: 'Florinel Maierean',
		allProjects: newArraySplice([...projects], 3, 1),
		highlightedProjects: [projects[3]],
	},
	{
		userId: '4',
		userName: 'Ionut Pistol',
		allProjects: newArraySplice([...projects], 2, 1),
		highlightedProjects: [projects[2]],
	},
	{
		userId: '5',
		userName: 'Enric Ruhi Velasco',
		allProjects: newArraySplice([...projects], 1, 1),
		highlightedProjects: [projects[1]],
	},
	{
		userId: '6',
		userName: 'Martin Augustinovic',
		allProjects: newArraySplice([...projects], 0, 1),
		highlightedProjects: [projects[0]],
	},
	{
		userId: '7',
		userName: 'Sara Martins',
		allProjects: projects,
		highlightedProjects: [],
	},
];
