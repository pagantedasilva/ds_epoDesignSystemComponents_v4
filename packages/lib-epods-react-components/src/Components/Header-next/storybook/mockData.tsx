const projects = ['Ansera', 'Clasera', 'DFR', 'PWB', 'Search Platform'];

export interface UserData {
    userId: string,
	userName: string,
	allProjects: string[],
	highlightedProjects: string[],
}[];

export const userData = [
	{
		userId: '1',
		userName: 'Pedro Agante Da Silva',
		allProjects: projects,
		highlightedProjects: projects,
	},
	{
		userId: '2',
		userName: 'Manuel Calvo Catalan',
		allProjects: projects,
		highlightedProjects: projects,
	},
	{
		userId: '3',
		userName: 'Florinel Maierean',
		allProjects: projects,
		highlightedProjects: [projects[3]],
	},
	{
		userId: '4',
		userName: 'Ionut Pistol',
		allProjects: projects,
		highlightedProjects: [projects[2]],
	},
	{
		userId: '5',
		userName: 'Enric Ruhi Velasco',
		allProjects: projects,
		highlightedProjects: [projects[1]],
	},
	{
		userId: '6',
		userName: 'Martin Augustinovic',
		allProjects: projects,
		highlightedProjects: [projects[0]],
	},
	{
		userId: '7',
		userName: 'Sara Martins',
		allProjects: projects,
		highlightedProjects: [],
	},

];