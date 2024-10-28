import { UserData } from '../types';
import { ProjectData } from '../../AppSwitcher/types';

export const projects: ProjectData[] = [
  {
    id: 1,
    label: 'Ansera',
    icon: 'ansera_logo',
    url: 'https://endurance.internal.epo.org/ansera/osa/',
    iconSource: 'ICON',
  },
  {
    id: 2,
    label: 'Added matter check',
    icon: 'added_matter_check',
    url: '',
    iconSource: 'ICON',
  },
  {
    id: 3,
    label: 'BMCD',
    icon: 'BMCD_logo',
    url: '',
    iconSource: 'ICON',
  },
  {
    id: 4,
    label: 'Classera',
    icon: 'classera_logo',
    url: '',
    iconSource: 'ICON',
  },
  {
    id: 5,
    label: 'DFR',
    icon: 'dfr',
    url: 'https://batavia.internal.epo.org/digital-file-repository/digital-file-repository-frontend-prod/',
    iconSource: 'ICON',
  },
  {
    id: 6,
    label: 'OPUS',
    icon: 'OPUS_logo',
    url: '',
    iconSource: 'ICON',
  },
  {
    id: 7,
    label: 'Task manager',
    icon: 'task_management_logo',
    url: '',
    iconSource: 'ICON',
  },
  {
    id: 8,
    label: 'Dossier portfolio',
    icon: 'dossier_portfolio_logo',
    url: '',
    iconSource: 'ICON',
  },
  {
    id: 9,
    label: 'CKT',
    icon: `CKTLogo`,
    iconSource: 'SVG',
    url: '',
  },
  {
    id: 10,
    label: 'EPO Service Portal',
    icon: `EPOServicePortalLogo`,
    iconSource: 'SVG',
    url: '',
  },
  {
    id: 11,
    label: 'Smart way 2',
    icon: `Smartway2Logo`,
    iconSource: 'SVG',
    url: '',
  },
  {
    id: 12,
    label: 'Succes Factors',
    icon: `SuccesFactorsLogo`,
    iconSource: 'SVG',
    url: '',
  },
  {
    id: 13,
    label: 'EPyQUE',
    icon: `EPyQUELogo`,
    iconSource: 'SVG',
    url: '',
  },
  {
    id: 14,
    label: 'TEST Long text label test overflow and hover readability TEST',
    icon: ``,
    url: 'https://intranet.epo.org/',
    iconSource: 'ICON',
  },
  {
    id: 15,
    label: 'Workload Admin',
    icon: `TemporaryLogo`,
    iconSource: 'SVG',
    url: '',
  },
  {
    id: 16,
    label: 'Intranet',
    icon: `IntranetLogo`,
    iconSource: 'SVG',
    url: '',
  },
];

const newArraySplice = (array: any[], start: number, elementNum: number) => {
  array.splice(start, elementNum);
  return array;
};

export const userData: UserData[] = [
  {
    userId: '1',
    projects: [...projects],
    userName: 'Pedro Agante Da Silva',
    // allProjects: newArraySplice([...projects], 7, 1),
    // highlightedProjects: [projects[7]],
  },
  {
    userId: '2',
    projects: [...projects],
    userName: 'Manuel Calvo Catalan',
    // allProjects: projects,
    // highlightedProjects: [],
  },
  {
    userId: '3',
    projects: [...projects],
    userName: 'Florinel Maierean',
    // allProjects: newArraySplice([...projects], 1, 1),
    // highlightedProjects: [projects[1]],
  },
  {
    userId: '4',
    projects: [...projects],
    userName: 'Ionut Pistol',
    // allProjects: newArraySplice([...projects], 4, 1),
    // highlightedProjects: [projects[4]],
  },
  {
    userId: '5',
    projects: [...projects],
    userName: 'Enric Ruhi Velasco',
    // allProjects: projects,
    // highlightedProjects: [],
  },
  {
    userId: '6',
    projects: [...projects],
    userName: 'Martin Augustinovic',
    // allProjects: newArraySplice([...projects], 0, 1),
    // highlightedProjects: [projects[0]],
  },
  {
    userId: '7',
    projects: [...projects],
    userName: 'Ricardo Mendonça',
    // allProjects: projects,
    // highlightedProjects: [],
  },
];
