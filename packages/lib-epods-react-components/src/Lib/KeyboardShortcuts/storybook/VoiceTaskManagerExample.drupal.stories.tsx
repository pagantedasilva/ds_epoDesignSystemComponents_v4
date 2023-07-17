import React from 'react';
import { Button } from '../../../Components';
import { useVoiceCommand } from '../hooks/useVoiceCommand.ts';
import { KeyboardShortcutsProvider } from '../KeyboardShortcutsProvider';
import { VoiceCommandsProvider } from '../VoiceCommandsProvider.tsx';
import { ButtonGroup } from '../../../Components/Button-group';
import { Widget } from './KeyboardShortcuts.drupal.stories';

export default {
	title: 'Experimental/KeyboardShortcuts/VoicePrototype',
	argTypes: {},
	parameters: {
		layout: 'fullscreen',
		docs: {
			source: {
				// type: 'code' // It shows all code of story not only the badge definition
			},
			description: {
				component: '',
			},
		},
	},
};

type Employee = {
	lastname: string;
	firstname: string;
	id: string;
};

let lastId = 0;

type Task = {
	id: string;
	name: string;
	assignedTo?: string;
	completed: boolean;
};

const LARRY: Employee = {
	firstname: 'Larry',
	lastname: 'Miles',
	id: 'lmiles',
};
const PEDRO: Employee = {
	firstname: 'Pedro',
	lastname: 'Agante da Silva',
	id: 'psilva',
};
const MARCUS: Employee = {
	firstname: 'Marcus',
	lastname: 'Morba',
	id: 'mmorba',
};
const JOAO: Employee = {
	firstname: 'João',
	lastname: 'Figueiredo',
	id: 'jfigueiredo',
};
const GHOST: Employee = {
	firstname: 'Ghost',
	lastname: 'Doe',
	id: 'theghoss',
};
const EMPLOYEES: Array<Employee> = [LARRY, PEDRO, MARCUS, JOAO, GHOST];

const TASKS: Array<Task> = [
	{
		id: `${lastId++}`,
		name: 'A11Y Audit PWB',
		completed: false,
		assignedTo: MARCUS.id,
	},
	{
		id: `${lastId++}`,
		name: 'September Sprint Planning',
		completed: false,
		assignedTo: PEDRO.id,
	},
	{
		id: `${lastId++}`,
		name: 'UX Support',
		completed: true,
		assignedTo: LARRY.id,
	},
	{
		id: `${lastId++}`,
		name: 'Voice Prototype',
		completed: false,
		assignedTo: JOAO.id,
	},
	{
		id: `${lastId++}`,
		name: 'Keyboard Shortcuts in PWB',
		completed: false,
		assignedTo: JOAO.id,
	},
	{
		id: `${lastId++}`,
		name: 'Keyboard Shortcuts in Ansera',
		completed: false,
	},
];

export const TaskManagerExample = () => {
	const [activeEmployeeOrTask, setActiveEmployeeOrTask] = React.useState<{
		type: 'employee' | 'task';
		id: string;
	} | null>(null);
	const [employeesWithTasks, setEmployeesWithTasks] = React.useState<
		Record<
			string,
			{
				employee: Employee;
				openTasksIds: Array<string>;
				completedTasksIds: Array<string>;
			}
		>
	>(
		EMPLOYEES.reduce(
			(acc, employee) => ({
				...acc,
				[employee.id]: {
					employee,
					openTasksIds: TASKS.filter(t => !t.completed && t.assignedTo === employee.id).map(task => task.id),
					completedTasksIds: TASKS.filter(t => t.completed && t.assignedTo === employee.id).map(
						task => task.id,
					),
				},
			}),
			{},
		),
	);
	const [tasksWithEmployees, setTasksWithEmployees] = React.useState<
		Record<
			string,
			{
				task: Task;
				employee: Employee | null;
			}
		>
	>(
		TASKS.reduce(
			(acc, task) => ({
				...acc,
				[task.id]: {
					task,
					employee: task.assignedTo ? employeesWithTasks[task.assignedTo].employee : null,
				},
			}),
			{},
		),
	);

	const markTaskAsCompleted = (id, completed = true) => {
		setTasksWithEmployees(old => ({
			...old,
			[id]: {
				...old[id],
				task: {
					...old[id].task,
					completed,
				},
			},
		}));
	};

	const assignTaskTo = (taskId, employeeId) => {
		setTasksWithEmployees(old => ({
			...old,
			[taskId]: {
				...old[taskId],
				task: {
					...old[taskId].task,
					assignedTo: employeeId,
				},
				employee: employeesWithTasks[employeeId]?.employee || null,
			},
		}));
	};

	React.useEffect(() => {
		setEmployeesWithTasks(
			EMPLOYEES.reduce(
				(acc, employee) => ({
					...acc,
					[employee.id]: {
						employee,
						openTasksIds: Object.keys(tasksWithEmployees).filter(
							taskId =>
								!tasksWithEmployees[taskId].task.completed &&
								tasksWithEmployees[taskId].task.assignedTo === employee.id,
						),
						completedTasksIds: Object.keys(tasksWithEmployees).filter(
							taskId =>
								tasksWithEmployees[taskId].task.completed &&
								tasksWithEmployees[taskId].task.assignedTo === employee.id,
						),
					},
				}),
				{},
			),
		);
	}, [tasksWithEmployees]);

	useVoiceCommand({
		id: 'mark-as-completed',
		name: 'mark as completed',
		command: 'mark as complete',
		callback: () => {
			if (!activeEmployeeOrTask || activeEmployeeOrTask.type === 'employee') {
				return;
			}

			markTaskAsCompleted(activeEmployeeOrTask.id, true);
		},
	});
	useVoiceCommand({
		id: 'mark-as-incomplete',
		name: 'mark as incomplete',
		command: 'mark as incomplete',
		callback: () => {
			if (!activeEmployeeOrTask || activeEmployeeOrTask.type === 'employee') {
				return;
			}

			markTaskAsCompleted(activeEmployeeOrTask.id, false);
		},
	});

	useVoiceCommand({
		id: 'assign-task-to',
		name: 'assign task to employee',
		command: 'assign to *',
		callback: (name: string) => {
			if (!activeEmployeeOrTask || activeEmployeeOrTask.type === 'employee') {
				return;
			}

			const match = EMPLOYEES.find(
				({ firstname, lastname }) =>
					firstname.toLowerCase() === name.toLowerCase() || lastname.toLowerCase() === name.toLowerCase(),
			);
			if (!match) {
				return;
			}

			assignTaskTo(activeEmployeeOrTask.id, match.id);
		},
	});

	useVoiceCommand({
		id: 'assign-task-to',
		name: 'assigned task to employee',
		command: 'assigned to *',
		callback: (name: string) => {
			if (!activeEmployeeOrTask || activeEmployeeOrTask.type === 'employee') {
				return;
			}

			const match = EMPLOYEES.find(
				({ firstname, lastname }) =>
					firstname.toLowerCase() === name.toLowerCase() || lastname.toLowerCase() === name.toLowerCase(),
			);
			if (!match) {
				return;
			}

			assignTaskTo(activeEmployeeOrTask.id, match.id);
		},
	});

	useVoiceCommand({
		id: 'set-all-tasks-to-complete',
		name: 'Set all tasks to complete',
		command: 'set all tasks as complete',
		callback: () => {
			if (!activeEmployeeOrTask || activeEmployeeOrTask.type === 'task') {
				return;
			}

			employeesWithTasks[activeEmployeeOrTask.id].openTasksIds.forEach(taskId => {
				markTaskAsCompleted(taskId, true);
			});
		},
	});

	useVoiceCommand({
		id: 'set-all-tasks-to-incomplete',
		name: 'Set all tasks to incomplete',
		command: 'set all tasks as incomplete',
		callback: () => {
			if (!activeEmployeeOrTask || activeEmployeeOrTask.type === 'task') {
				return;
			}

			employeesWithTasks[activeEmployeeOrTask.id].openTasksIds.forEach(taskId => {
				markTaskAsCompleted(taskId, false);
			});
		},
	});

	return (
		<>
			<div
				style={{
					display: 'grid',
					gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
					gridTemplateRows: 'repeat(2, minmax(0, 1fr))',
					gap: '20px',
					width: '100vw',
					height: '100vh',
					padding: '20px',

					gridAutoFlow: 'column',
				}}
			>
				<Widget id={1} title='Employees'>
					<ul
						role='list'
						style={{
							margin: 0,
							padding: 0,
						}}
					>
						{Object.keys(employeesWithTasks).map(id => (
							<li
								key={id}
								tabIndex={0}
								style={{
									display: 'flex',
									justifyContent: 'space-between',
									alignItems: 'center',
									padding: '6px 10px',
									backgroundColor:
										activeEmployeeOrTask &&
										activeEmployeeOrTask.type === 'employee' &&
										activeEmployeeOrTask.id === id
											? '#f1f1f1'
											: 'white',
								}}
								onFocus={() => setActiveEmployeeOrTask({ type: 'employee', id })}
							>
								<div
									style={{
										display: 'flex',
										flexDirection: 'column',
									}}
								>
									<span>
										{employeesWithTasks[id].employee.firstname}{' '}
										{employeesWithTasks[id].employee.lastname}
									</span>
									<span>{id}</span>
								</div>
								<span>
									{employeesWithTasks[id].openTasksIds.length}
									&nbsp;Pending&nbsp;
									{employeesWithTasks[id].openTasksIds.length === 1 ? 'Task' : 'Tasks'}
								</span>
							</li>
						))}
					</ul>
				</Widget>
				<Widget id={2} title='Tasks'>
					<ul
						role='list'
						style={{
							margin: 0,
							padding: 0,
						}}
					>
						{Object.keys(tasksWithEmployees).map(id => (
							<li
								key={id}
								tabIndex={0}
								style={{
									display: 'flex',
									alignItems: 'center',
									padding: '6px 10px',
									backgroundColor:
										activeEmployeeOrTask &&
										activeEmployeeOrTask.type === 'task' &&
										activeEmployeeOrTask.id === id
											? '#f1f1f1'
											: 'white',
								}}
								onFocus={() => setActiveEmployeeOrTask({ type: 'task', id })}
							>
								<span style={{ width: '8ch' }}>
									{tasksWithEmployees[id].task.completed ? 'DONE' : 'OPEN'}
								</span>
								<span style={{ flex: '1' }}>{tasksWithEmployees[id].task.name}</span>

								<span>
									{tasksWithEmployees[id].task.assignedTo
										? employeesWithTasks[tasksWithEmployees[id].task.assignedTo].employee.id
										: 'UNASSIGNED'}
								</span>
							</li>
						))}
					</ul>
				</Widget>
				<Widget
					id={3}
					title='Selection'
					style={{
						gridRow: '1 / -1',
					}}
				>
					{activeEmployeeOrTask ? (
						activeEmployeeOrTask.type === 'employee' ? (
							<>
								<h2 style={{ fontSize: '30px' }}>{activeEmployeeOrTask.id}</h2>
								<h3 style={{ fontSize: '20px', marginTop: '20px' }}>Open Tasks</h3>
								{employeesWithTasks[activeEmployeeOrTask.id].openTasksIds.length === 0 ? (
									'No Tasks'
								) : (
									<ul
										role='list'
										style={{
											margin: 0,
											padding: 0,
										}}
									>
										{employeesWithTasks[activeEmployeeOrTask.id].openTasksIds.map(taskId => (
											<li
												key={taskId}
												style={{
													display: 'flex',
												}}
											>
												<span style={{ width: '8ch' }}>
													{tasksWithEmployees[taskId].task.completed ? 'DONE' : 'OPEN'}
												</span>
												<span style={{ flex: '1' }}>
													{tasksWithEmployees[taskId].task.name}
												</span>

												{tasksWithEmployees[taskId].task.completed ? (
													<Button
														onClick={() =>
															markTaskAsCompleted(
																tasksWithEmployees[taskId].task.id,
																false,
															)
														}
													>
														Mark as not completed
													</Button>
												) : (
													<Button
														onClick={() =>
															markTaskAsCompleted(
																tasksWithEmployees[taskId].task.id,
																true,
															)
														}
													>
														Mark as Completed
													</Button>
												)}
											</li>
										))}
									</ul>
								)}

								<h3 style={{ fontSize: '20px', marginTop: '20px' }}>Completed Tasks</h3>
								{employeesWithTasks[activeEmployeeOrTask.id].completedTasksIds.length === 0 ? (
									'No Tasks'
								) : (
									<ul
										role='list'
										style={{
											margin: 0,
											padding: 0,
										}}
									>
										{employeesWithTasks[activeEmployeeOrTask.id].completedTasksIds.map(taskId => (
											<li
												key={taskId}
												style={{
													display: 'flex',
												}}
											>
												<span style={{ width: '8ch' }}>
													{tasksWithEmployees[taskId].task.completed ? 'DONE' : 'OPEN'}
												</span>
												<span style={{ flex: '1' }}>
													{tasksWithEmployees[taskId].task.name}
												</span>

												{tasksWithEmployees[taskId].task.completed ? (
													<Button
														onClick={() =>
															markTaskAsCompleted(
																tasksWithEmployees[taskId].task.id,
																false,
															)
														}
													>
														Mark as not completed
													</Button>
												) : (
													<Button
														onClick={() =>
															markTaskAsCompleted(
																tasksWithEmployees[taskId].task.id,
																true,
															)
														}
													>
														Mark as Completed
													</Button>
												)}
											</li>
										))}
									</ul>
								)}
							</>
						) : (
							<>
								<h2 style={{ fontSize: '30px' }}>
									({activeEmployeeOrTask.id}) {tasksWithEmployees[activeEmployeeOrTask.id].task.name}
								</h2>
								<div>
									<h3 style={{ fontSize: '20px', marginTop: '20px' }}>Assigned To</h3>

									<span>
										{tasksWithEmployees[activeEmployeeOrTask.id].employee?.lastname ?? 'UNASSIGNED'}
									</span>
								</div>
								<div style={{ marginTop: '20px' }} />

								{tasksWithEmployees[activeEmployeeOrTask.id].task.completed ? (
									<Button onClick={() => markTaskAsCompleted(activeEmployeeOrTask.id, false)}>
										Mark as not completed
									</Button>
								) : (
									<Button onClick={() => markTaskAsCompleted(activeEmployeeOrTask.id, true)}>
										Mark as Completed
									</Button>
								)}
								<div style={{ marginTop: '10px' }} />
								<Button
									onClick={() =>
										assignTaskTo(
											activeEmployeeOrTask.id,
											tasksWithEmployees[activeEmployeeOrTask.id].employee?.id === GHOST.id
												? JOAO.id
												: GHOST.id,
										)
									}
								>
									Assign task to{' '}
									{tasksWithEmployees[activeEmployeeOrTask.id].employee?.id === GHOST.id
										? `${JOAO.firstname} ${JOAO.lastname}`
										: `${GHOST.firstname} ${GHOST.lastname}`}
								</Button>
							</>
						)
					) : (
						<>
							<span>Select an employee or a task</span>
						</>
					)}
				</Widget>
			</div>
		</>
	);
};
TaskManagerExample.decorators = [
	Story => (
		<KeyboardShortcutsProvider
			allShortcuts={[
				{
					id: 'W1',
					name: `Go to Employees`,
					initialKeys: 'alt+1',
				},
				{
					id: 'W2',
					name: `Go to Tasks`,
					initialKeys: 'alt+2',
				},
				{
					id: 'W3',
					name: `Go to Selection`,
					initialKeys: 'alt+3',
				},
				{
					id: 'widget-collapse',
					name: 'Collapse',
					isLocal: true,
					initialKeys: 'ctrl+k',
				},
				{
					id: 'widget-expand',
					name: 'Expand',
					isLocal: true,
					initialKeys: 'ctrl+l',
				},
			]}
		>
			<VoiceCommandsProvider>
				<Story />
			</VoiceCommandsProvider>
		</KeyboardShortcutsProvider>
	),
];
