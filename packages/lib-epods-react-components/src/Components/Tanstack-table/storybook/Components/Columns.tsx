import React from "react";
import { Cell, Column, ColumnDef, SortingFn } from '@tanstack/react-table';
import { get } from "lodash";

import { Checkbox } from '../../../Checkbox';
import Truncated from './TruncatedText';
import { Tooltip } from '../../../Tooltip';
import { MIcon } from '../../../Icon';

export const ApplicationNumberColor = {
  phaseSearchColor: 'var(--epods--color-grey-0)',
	phaseSearchBackgroundColor: 'var(--epods--color-green-600)',
	phaseExaminationColor: 'var(--epods--color-grey-0)',
	phaseExaminationBackgroundColor: 'var(--epods--color-blue-700)',
	phaseOppositionColor: 'var(--epods--color-grey-0)',
	phaseOppositionBackgroundColor: 'var(--epods--color-purple-700)',
	phaseAppealColor: 'var(--epods--color-grey-0)',
	phaseAppealBackgroundColor: 'var(--epods--color-red-800)',
	phasePostGrandColor: 'var(--epods--color-grey-0)',
	phasePostGrandBackgroundColor: 'var(--epods--color-brown-600)',
	phaseIntakeColor: 'var(--epods--color-grey-950)',
	phaseIntakeBackgroundColor: 'var(--epods--color-yellow-800)',
	phaseReceivingSectionOfficeColor: 'var(--epods--color-grey-950)',
	phaseReceivingSectionOfficeBackgroundColor: 'var(--epods--color-yellow-800)',
}

export function getPhaseDetails(phase: string) {
	const phases = {
		S: {
			code: 'S',
			label: 'Search',
			backgroundColor: ApplicationNumberColor.phaseSearchBackgroundColor
		},
		E: {
			code: 'E',
			label: 'Examination',
			backgroundColor: ApplicationNumberColor.phaseExaminationBackgroundColor
		},
		O: {
			code: 'O',
			label: 'Opposition',
			backgroundColor: ApplicationNumberColor.phaseOppositionBackgroundColor,
		},
		A: {
			code: 'A',
			label: 'Appeal',
			backgroundColor: ApplicationNumberColor.phaseAppealBackgroundColor
		},
		P: {
			code: 'P',
			label: 'Post grand',
			backgroundColor: ApplicationNumberColor.phasePostGrandBackgroundColor
		},
		I: {
			code: 'I',
			label: 'Intake',
			backgroundColor: ApplicationNumberColor.phaseIntakeBackgroundColor
		},
		R: {
			code: 'R',
			label: 'Receiving Section Office',
			backgroundColor: ApplicationNumberColor.phaseReceivingSectionOfficeBackgroundColor
		}
	};

	return phases[phase];
}

const getInitialWithDot = (name) => {
  if (name.length > 0) {
    return name.charAt(0) + '.';
  }
  return '';
};

const formatDate = (date) => {
  const newDate = new Date(date);
  
  const day = String(newDate.getDate()).padStart(2, '0');
  const month = String(newDate.getMonth() + 1).padStart(2, '0');
  const year = String(newDate.getFullYear()).slice(-2);
  return `${day}.${month}.${year}`;
};

const filterPeople = (
  people: any[],
  taskType?: string,
  isPreviewHeader?: boolean,
): any[] => {
  if (!isPreviewHeader) {
    return (
      people?.filter(
        ({ role }) =>
          role && role !== taskType && ['CH', '2E', '1E', 'LE'].includes(role),
      ) ?? []
    );
  } else {
    return people;
  }
};

const sortByLastNameFn: SortingFn<any> = (rowA, rowB, _columnId) => {
  const aLastName = rowA.original?.assignedPerson?.lastName?.split(' ').slice(-1)[0];
  const bLastName = rowB.original?.assignedPerson?.lastName?.split(' ').slice(-1)[0];
  return aLastName.localeCompare(bLastName);
}

const sortByYesNoFn: SortingFn<any> = (rowA, rowB, _columnId) => {
  const aOldFile = rowA.original?.oldFile;
  const bOldFile = rowB.original?.oldFile;

  return aOldFile === bOldFile ? 0 : aOldFile ? -1 : 1;
}

const sortByDateYYMMDD: SortingFn<any> = (rowA, rowB, _columnId) => {
  const dateA = new Date(rowA.original?.taskLimitDate);
  const dateB = new Date(rowB.original?.taskLimitDate);
  
  if (dateA < dateB) {
    return -1;
  }
  if (dateA > dateB) {
    return 1;
  }
  return 0;
}

const sortByString: SortingFn<any> = (rowA, rowB, _columnId) => {
  const stringA = rowA.original?.dossier?.phase?.toLowerCase();
  const stringB = rowB.original?.dossier?.phase.toLowerCase();

  if (stringA < stringB) {
    return -1;
  }
  if (stringA > stringB) {
    return 1;
  }
  return 0;
}

const sortByLastNameExaminer: SortingFn<any> = (rowA, rowB, _columnId) => {
  const peopleA = filterPeople(rowA.original.people ?? [], rowA.original.highlightedFields,
    rowA.original.taskType
  );
  const personA = peopleA.find(person => person.role === '2E')?.lastName || '';

  const peopleB = filterPeople(rowB.original.people ?? [], rowB.original.highlightedFields ?? {}, rowB.original.taskType);
  const personB = peopleB.find(person => person.role === '2E')?.lastName || '';

  if (personA < personB) {
    return -1;
  }
  if (personA > personB) {
    return 1;
  }
  return 0;

}

interface TableViewCellProps {
  data: any;
  index?: number;
  cell?: Cell<any, unknown>;
  column?: Column<any, unknown>;
}

const CheckboxCell: React.FC<TableViewCellProps> = React.memo(({ data }: any) => {

  return (
    <Checkbox
      aria-label={`Task item ${data.taskName}`}
      tabIndex={-1}
      className="d-flex justify-content-center"
    />
  )
});

const DossierStatusCell: React.FC<TableViewCellProps> = React.memo(({ data }) => {
  const orderStatus = data.dossier?.orderStatus;

  return orderStatus ? <span>{orderStatus}</span> : null;
});

const PendingCell: React.FC<TableViewCellProps> = React.memo(({ data }) => {
  const pending = data.pending;

  return <>
    {Boolean(pending) && (
      <Tooltip content={'Set to pending by FO - see comments'}>
        <MIcon icon="pending" />
      </Tooltip>
    )}
  </>
});

const UrgentCell: React.FC<TableViewCellProps> = React.memo(({ data }) => {
  const urgent = data.urgent ? 'Yes' : 'No';

  return <span>{urgent}</span>;
});

const PriorityCell: React.FC<TableViewCellProps> = React.memo(({ data }) => {
  const parsedPriorityLabel = data.dossier?.priorityGroupLabel || '';
  const priorityGroup = data.dossier?.priorityGroup || '';

  const displayText = parsedPriorityLabel && priorityGroup
    ? `${parsedPriorityLabel}:${priorityGroup}`
    : parsedPriorityLabel || priorityGroup;

  return (
    <span>{displayText}</span>
  );
});

const OldCell: React.FC<TableViewCellProps> = React.memo(({ data }) => {
  const oldFile = data.oldFile ? 'OLD' : '';

    return <div style={{
      backgroundColor: data.oldFile ? 'var(--epods--color-red-800)' : '',
      textAlign: 'center',
      width: '100%',
      alignSelf: 'center',
      marginBottom: 'auto',
      color: 'white',
      fontWeight: 'bold'
    }}>
      {oldFile}
    </div>;
});

const TargetCell: React.FC<TableViewCellProps> = React.memo(() => {

  return (
    <span></span>
  );
});

const TimelinessCell: React.FC<TableViewCellProps> = React.memo(() => {

  return (
    <span></span>
  );
});

const TaskCreationDateCell: React.FC<TableViewCellProps> = React.memo(({ data }) => {
  const completionDate = formatDate(data.completionDate);

  return (
    <span>{completionDate}</span>
  );
});

const TaskDueDateCell: React.FC<TableViewCellProps> = React.memo(({ data }) => {
  const dueDate = data.taskLimitDate;

  if (dueDate && dueDate !== 0) {
    return (
      <span>{formatDate(dueDate)}</span>
    );
  }
  return null;
});

const LeadLimitDateCell: React.FC<TableViewCellProps> = React.memo(({ data }) => {
  const limitDate = data.dossier.limitDate;

  if (limitDate && limitDate !== 0) {
    return (
      <span className="ml-xs">{formatDate(limitDate)}</span>
    );
  }
  return null;
});

const LeadLimitTypeCell: React.FC<TableViewCellProps> = React.memo(({ data }) => {
  const getFirstLetter = (str) => {
  if (str.length > 0) {
    return str.charAt(0);
  }
  return '';
  };
  
  const limitDate = data.dossier?.limitDateType ? getFirstLetter(data.dossier?.limitDateType) : '';

  return (
    <span>{limitDate}</span>
  );
});

const Procedure: React.FC<TableViewCellProps> = React.memo(({ data }) => {
  const applicationType = data.dossier?.applicationType;

  return <div>{applicationType}</div>;
});

const Phase: React.FC<TableViewCellProps> = React.memo(({ data }) => {
  const phase = data.dossier?.phase;

  return <div style={{
    backgroundColor: `${getPhaseDetails(phase)?.backgroundColor}`,
    textAlign: 'center',
    width: '100%',
    alignSelf: 'center',
    marginBottom: 'auto',
    color:'var(--epods--color-grey-0)'
  }}>{phase}</div>;
});

const ApplicationNumber: React.FC<TableViewCellProps> = React.memo(({ data }) => {
  const applicationNumber = get(
    data.highlightedFields,
    'dossier.applicationNumber',
    data.dossier?.applicationNumber,
  );

  return (
    <div dangerouslySetInnerHTML={{ __html: applicationNumber }} />
  );
});

const DossierNumber: React.FC<TableViewCellProps> = React.memo(({ data }) => {
  const dossierNumber = get(
    data.highlightedFields,
    'dossier.dossierNumber',
    data.dossier?.dossierNumber,
  );

  return <div dangerouslySetInnerHTML={{ __html: dossierNumber }} />;
});

const PublicationCell: React.FC<TableViewCellProps> = React.memo(() => {

  return (
    <span></span>
  );
});

const TitleOfInvention: React.FC<TableViewCellProps> = React.memo(({ data }) => {
  const title = get(data.highlightedFields, 'dossier.title', data.dossier?.title);

  return <Truncated dangerouslySetInnerHTML={{ __html: title}} />;
});

const ApplicantCell: React.FC<TableViewCellProps> = React.memo(({ data }) => {
  const applicantName = data.dossier.applicantName;

  return (
    <Truncated>{applicantName}</Truncated>
  );
});

const RepresentativeCell: React.FC<TableViewCellProps> = React.memo(({ data }) => {
  const representative = data.dossier?.representative;

  return (
    <span>{representative}</span>
  );
});

const ProceduralLanguageCell: React.FC<TableViewCellProps> = React.memo(({ data }) => {
  const proceduralLanguage = data.dossier.proceduralLanguage;
  return (
    <span>{proceduralLanguage}</span>
  );
});

const TechnicalFieldCell: React.FC<TableViewCellProps> = React.memo(() => {

  return (
    <span></span>
  );
});

const TagsCell: React.FC<TableViewCellProps> = React.memo(({ data }) => {
  const tagsToShow = data.tags || [];

    return <span>{tagsToShow.length}</span>
});

const ActionCell: React.FC<TableViewCellProps> = React.memo(({ data }) => {
  const actionType =  data.actionType;
  return (
    <span>{actionType}</span>
  );
});

const TitleTaskTypeCell: React.FC<TableViewCellProps> = React.memo(({ data }) => {  
  const text = data.taskName && data.taskType ? `${data.taskName}/${data.taskType}` : '';

  return (
    <Truncated>{text}</Truncated>
  );
});

const CDRListNameCell: React.FC<TableViewCellProps> = React.memo(() => {

  return (
    <span></span>
  );
});

const TaskRole: React.FC<TableViewCellProps> = React.memo(({ data }) => {
  const item = {
    assignedPersonName: data.assignedPerson?.fullName,
    code: data.assignedPerson?.code,
    isNoUserAssigned: data.isNoUserAssigned,
    taskType: data?.taskType,
    isCurrentUser: true
  };

  const code = item?.taskType ? item?.code?.[item.taskType] || item.taskType : item.taskType;
  
  return (
    <span>{code}</span>
  );
});

const AssignedCell: React.FC<TableViewCellProps> = React.memo(({ data }) => {
  const assigned = data?.assignedPerson ? 'y' : 'n';

  return (
    <span>{assigned}</span>
  );
});

const Assignee: React.FC<TableViewCellProps> = React.memo(({ data }) => {
  const assignedPerson = `${data?.assignedPerson?.firstName || ''} ${getInitialWithDot(data?.assignedPerson?.lastName || '')}`;

    return (
      <span>{assignedPerson}</span>
    );
});

const DirectorateCell: React.FC<TableViewCellProps> = React.memo(({ data }) => {
  const directorate = data.directorate;

  return (
    <span>{directorate}</span>
  );
});

const OppoDirectorateCell: React.FC<TableViewCellProps> = React.memo(() => {

  return (
    <span></span>
  );
});

const TeamNameCell: React.FC<TableViewCellProps> = React.memo(({ data }) => {
  const teamName = data.team?.teamName;

  return (
    <span>{teamName}</span>
  );
});

const FirstExaminerNameCell: React.FC<TableViewCellProps> = React.memo(({ data }) => {
  const people = filterPeople(data.people ?? [], data.highlightedFields ?? {},
    data.taskType
  );

  const person = people.find(person => person.role === '1E');

  if (person) {
    const personName = `${person?.firstName || ''} ${getInitialWithDot(person?.lastName || '')}`;
    return (
      <span>{personName}</span>
      );
  }
  return null;
});

const SecondExaminerNameCell: React.FC<TableViewCellProps> = React.memo(({ data }) => {
  const people = filterPeople(data.people ?? [], data.highlightedFields ?? {},
    data.taskType
  );

  const person = people.find(person => person.role === '2E');

  if (person) {
    const personName = `${person?.firstName || ''} ${getInitialWithDot(person?.lastName || '')}`;
    return (
      <span>{personName}</span>
      );
  }
  return null;
});

const ChairmanExaminerNameCell: React.FC<TableViewCellProps> = React.memo(({ data }) => {
  const people = filterPeople(data.people ?? [], data.highlightedFields ?? {},
    data.taskType
  );

  const person = people.find(person => person.role === 'CH');

  if (person) {
    const personName = `${person?.firstName || ''} ${getInitialWithDot(person?.lastName || '')}`;
    return (
      <span>{personName}</span>
      );
  }
  return null;
});

const LeExaminerNameCell: React.FC<TableViewCellProps> = React.memo(({ data }) => {
  const people = filterPeople(data.people ?? [], data.highlightedFields ?? {},
    data.taskType
  );

  const person = people.find(person => person.role === 'LE');

  if (person) {
    const personName = `${person?.firstName || ''} ${getInitialWithDot(person?.lastName || '')}`;
    return (
      <span>{personName}</span>
      );
  }
  return null;
});

export const defaultVisibleColumns: string[] = [
  'select',
  'old',
  'target',
  'leadLimitDate',
  'leadLimitType',
  'phase',
  'applicationNumber',
  'dossierNumber',
  'titleOfInvention',
  'applicant',
  'proceduralLanguage',
  'class',
  'tags',
  'titleOrTaskType'
];

  export const columns: ColumnDef<any>[] = [
  {
    accessorKey: 'select',
    header: '',
    maxSize: 35,
    minSize: 35,
    size: 35,
    enableSorting: false,
    cell: ({ row }) => <CheckboxCell data={row.original} index={row.index} />,
    },
    {
    accessorKey: 'unread',
    header: '',
    maxSize: 20,
    minSize: 20,
    size: 20,
    },
    {
    accessorKey: 'rankNumber',
    header: '#',
    maxSize: 30,
    minSize: 30,
    size: 30,
    },
    {
    accessorKey: 'kpi',
    header: 'KPI',
    maxSize: 50,
    minSize: 50,
    size: 50,
    },
    {
    accessorKey: 'dossierStatus',
    header: 'Dossier Status',
    maxSize: 70,
    minSize: 70,
    size: 70,
    cell: ({ row }) => <DossierStatusCell data={row.original} />,
    },
    {
    accessorKey: 'pending',
    header: 'Pending',
    maxSize: 50,
    minSize: 50,
    size: 50,
    cell: ({ row }) => <PendingCell data={row.original} />,
    },
    {
    accessorKey: 'urgent',
    header: 'Urgent',
    maxSize: 20,
    minSize: 20,
    size: 20,
    cell: ({ row }) => <UrgentCell data={row.original} />,
  },
  {
    accessorKey: 'priority',
    header: 'PRIO',
    maxSize: 40,
    minSize: 40,
    size: 40,
    cell: ({ row }) => <PriorityCell data={row.original} />,
  },
  {
    accessorKey: 'old',
    header: 'OLD',
    maxSize: 38,
    minSize: 38,
    size: 38,
    sortingFn: sortByYesNoFn,
    cell: ({ row }) => <OldCell data={row.original} />,
    },
    {
    accessorKey: 'target',
    header: 'Target',
    maxSize: 50,
    minSize: 50,
    size: 50,
    cell: ({ row }) => <TargetCell data={row.original} />,
    },
    {
    accessorKey: 'timeliness',
    header: 'Timeliness',
    maxSize: 66,
    minSize: 10,
    size: 10,
    cell: ({ row }) => <TimelinessCell data={row.original} />,
    },
    {
    accessorKey: 'taskCreationDate',
    header: 'Task creation date',
    maxSize: 66,
    minSize: 66,
    size: 66,
    cell: ({ row }) => <TaskCreationDateCell data={row.original} />,
  },
  {
    accessorKey: 'taskDueDate',
    header: 'Task due date',
    maxSize: 66,
    minSize: 66,
    size: 66,
    sortingFn: sortByDateYYMMDD,
    cell: ({ row }) => <TaskDueDateCell data={row.original} />,
    },
    {
    accessorKey: 'leadLimitDate',
    header: 'Limit',
    maxSize: 68,
    minSize: 68,
    size: 68,
    cell: ({ row }) => <LeadLimitDateCell data={row.original} />,
    },
    {
    accessorKey: 'leadLimitType',
    header: 'Limit type',
    maxSize: 20,
    minSize: 20,
    size: 20,
    cell: ({ row }) => <LeadLimitTypeCell data={row.original} />,
  },
    {
    accessorKey: 'procedure',
    header: 'Procedure',
    maxSize: 110,
    minSize: 110,
    size: 110,
    cell: ({ row }) => <Procedure data={row.original} />,
    },
    {
    accessorKey: 'phase',
    header: 'Phase',
    maxSize: 30,
    minSize: 30,
    size: 30,
    sortingFn: sortByString,
    cell: ({ row }) => <Phase data={row.original} />,
  },
  {
    accessorKey: 'applicationNumber',
    header: 'Application #',
    size: 150,
    cell: ({ row }) => <ApplicationNumber data={row.original} />,
    },
    {
    accessorKey: 'dossierNumber',
    header: 'Dossier #',
    size: 106,
    cell: ({ row }) => <DossierNumber data={row.original} />,
    },
    {
    accessorKey: 'publicationNumber',
    header: 'Publication #',
    maxSize: 140,
    minSize: 30,
    size: 108,
    cell: ({ row }) => <PublicationCell data={row.original} />,
    },
    {
    accessorKey: 'titleOfInvention',
    header: 'Title',
    maxSize: 700,
    size: 400,
    cell: ({ row }) => <TitleOfInvention data={row.original} />,
    },
    {
    accessorKey: 'applicant',
    header: 'Applicant',
    maxSize: 600,
    size: 400,
    enableSorting: true,
    cell: ({ row }) => <ApplicantCell data={row.original} />,
    },
    {
    accessorKey: 'representative',
    header: 'Representative',
    maxSize: 70,
    minSize: 70,
    size: 70,
    cell: ({ row }) => <RepresentativeCell data={row.original} />,
    },
    {
    accessorKey: 'proceduralLanguage',
    header: 'PROL',
    maxSize: 36,
    minSize: 36,
    size: 36,
    cell: ({ row }) => <ProceduralLanguageCell data={row.original} />,
    },
    {
    accessorKey: 'technicalField',
    header: 'Technical field',
    maxSize: 70,
    minSize: 70,
    size: 70,
    cell: ({ row }) => <TechnicalFieldCell data={row.original} />,
    },
    {
    accessorKey: 'tags',
    header: 'Tags',
    maxSize: 100,
    minSize: 70,
    size: 100,
    cell: ({ row }) => <TagsCell data={row.original} />,
    },
    {
    accessorKey: 'action',
    header: 'Action',
    maxSize: 70,
    minSize: 70,
    size: 70,
    cell: ({ row }) => <ActionCell data={row.original} />,
  },
  {
    accessorKey: 'titleOrTaskType',
    header: 'Task',
    maxSize: 500,
    cell: ({ row, column }) => <TitleTaskTypeCell data={row.original} column={column} />,
    },
    {
    accessorKey: 'cdrListName',
    header: 'CDR List name',
    maxSize: 70,
    minSize: 70,
    size: 70,
    cell: ({ row }) => <CDRListNameCell data={row.original} />,
  },
  {
    accessorKey: 'taskRole',
    header: 'Task role',
    maxSize: 70,
    minSize: 70,
    size: 70,
    cell: ({ row }) => <TaskRole data={row.original} />,
    },
    {
    accessorKey: 'assigned',
    header: 'Assigned',
    maxSize: 30,
    minSize: 30,
    size: 30,
    cell: ({ row }) => <AssignedCell data={row.original} />,
  },
  {
    accessorKey: 'assigneName',
    header: 'Assignee name',
    size: 80,
    sortingFn: sortByLastNameFn,
    cell: ({ row }) => <Assignee data={row.original} />,
    },
    {
    accessorKey: 'directorate',
    header: 'Directorate',
    maxSize: 70,
    minSize: 70,
    size: 70,
    cell: ({ row }) => <DirectorateCell data={row.original} />,
    },
    {
    accessorKey: 'oppoDirectorate',
    header: 'Oppo directorate',
    maxSize: 70,
    minSize: 70,
    size: 70,
    cell: ({ row }) => <OppoDirectorateCell data={row.original} />,
    },
    {
    accessorKey: 'teamName',
    header: 'Team name',
    maxSize: 80,
    minSize: 80,
    size: 80,
    cell: ({ row }) => <TeamNameCell data={row.original} />,
  },
  {
    accessorKey: 'firstExaminerName',
    header: '1E name',
    size: 90,
    cell: ({ row }) => <FirstExaminerNameCell data={row.original} />,
  },
  {
    accessorKey: 'secondExaminerName',
    header: '2E name',
    size: 90,
    sortingFn: sortByLastNameExaminer,
    cell: ({ row }) => <SecondExaminerNameCell data={row.original} />,
  },
  {
    accessorKey: 'chairman',
    header: 'CH name',
    size: 90,
    cell: ({ row }) => <ChairmanExaminerNameCell data={row.original} />,
  },
  {
    accessorKey: 'leNAme',
    header: 'LE name',
    size: 80,
    cell: ({ row }) => <LeExaminerNameCell data={row.original} />,
  },
];
