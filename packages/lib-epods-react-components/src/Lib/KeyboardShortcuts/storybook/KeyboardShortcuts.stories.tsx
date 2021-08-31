// import '../../../wdyr';
import { styled } from 'baseui';
import React from 'react';
import { Button } from '../../../Components';
import { MIcon } from '../../../Components/Icon';
import { StatefulTooltip } from '../../../Components/Tooltip/viewStateful';
import { focusRing } from '../../../Themes/base/focusRing';
import { useKeyboardShortcut } from '../hooks/useKeyboardShortcut';
import { useVoiceCommand } from '../hooks/useVoiceCommand.ts';
import { KeyboardShortcutsProvider } from '../KeyboardShortcutsProvider';
import { VoiceCommandsProvider } from '../VoiceCommandsProvider.tsx';
import { ButtonGroup } from '../../../Components/Button-group';

export default {
	title: 'Experimental/KeyboardShortcuts',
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
const withProvider = Story => (
	<KeyboardShortcutsProvider
		allShortcuts={[
			{
				id: 'C0',
				name: `Alert the current time`,
				initialKeys: 'ctrl+a',
			},
			{
				id: '1',
				name: `This is a shortcut with a long title, and I mean, really long`,
				initialKeys: 'ctrl+j',
			},
			{
				id: '2',
				group: 'Shortcut category title',
				name: 'This is a shortcut with a long title',
				initialKeys: 'shift+A',
			},
			{
				id: '3',
				group: 'Shortcut category title',
				name: 'Shortcut title',
				initialKeys: 'shift+B',
			},
			{
				id: '4',
				group: 'Shortcut category title',
				name: 'This shortcut can’t be desactivated by the user',
				initialKeys: 'shift+C',
				isDesactivatable: false,
			},
			{
				id: '5',
				group: 'Shortcut category title',
				name: 'This shortcut can’t be changed by the user',
				initialKeys: 'shift+D',
				isOverridable: false,
			},
			{
				id: 'M1',
				group: 'Miscellaneous',
				name: 'Shortcut title 1',
				initialKeys: 'meta+1',
			},
			{
				id: 'M2',
				group: 'Miscellaneous',
				name: 'Shortcut title 2',
				initialKeys: 'meta+2',
			},
			{
				id: 'M3',
				group: 'Miscellaneous',
				name: 'Shortcut title 3',
				initialKeys: 'meta+3',
			},
			{
				id: 'M4',
				group: 'Miscellaneous',
				name: 'Shortcut title 4',
				initialKeys: 'meta+4',
			},
			{
				id: 'M5',
				group: 'Miscellaneous',
				name: 'Shortcut title 5',
				initialKeys: 'meta+5',
			},
			{
				id: 'M6',
				group: 'Miscellaneous',
				name: 'Shortcut title 6',
				initialKeys: 'meta+6',
			},
			{
				id: 'M7',
				group: 'Miscellaneous',
				name: 'Shortcut title 7',
				initialKeys: 'meta+7',
			},
			{
				id: 'M8',
				group: 'Miscellaneous',
				name: 'Shortcut title 8',
				initialKeys: 'meta+8',
			},
			{
				id: 'M9',
				group: 'Miscellaneous',
				name: 'Shortcut title 9',
				initialKeys: 'meta+9',
			},
		]}
	>
		<Story />
	</KeyboardShortcutsProvider>
);

function AlertCurrentTime() {
	useKeyboardShortcut({
		id: 'C0',
		handler: () => {
			alert(`The current time is: ${new Date().toLocaleTimeString('en')}`);
		},
	});

	return null;
}

function AlertColleagueTimezone() {
	useKeyboardShortcut({
		id: 'C0',
		handler: () => {
			alert(`The current time is: ${new Date().toLocaleTimeString('en')}`);
		},
	});

	return null;
}

export const Base = ({ children = 50, ...args }: any) => {
	return (
		<div style={{ width: '100vw', height: '100vh' }}>
			<h1 style={{ color: 'red' }}>(NOT READY FOR USING)</h1>
			<AlertCurrentTime />
		</div>
	);
};
Base.decorators = [withProvider];

const WidgetBase = styled('div', {
	background: '#fdfdfd',
	border: '1px solid #ddd',
	borderRadius: '4px',
	padding: '1rem',
	':focus-within': focusRing,
});

const Widget: React.FC<React.ComponentProps<'div'> & {
	id: number;
	title: string;
}> = ({ id, title, children, ...rest }) => {
	const ref = React.useRef<HTMLDivElement>();
	const [isCollapsed, setIsCollapsed] = React.useState(false);

	const { keys: keysCollapse } = useKeyboardShortcut({
		id: 'widget-collapse',
		focusedScope: ref,
		handler: () => {
			setIsCollapsed(true);
		},
	});
	const { keys: keysExpand } = useKeyboardShortcut({
		id: 'widget-expand',
		focusedScope: ref,
		handler: () => {
			setIsCollapsed(false);
		},
	});

	const { keys: keysFocus } = useKeyboardShortcut({
		id: `W${id}`,
		handler: () => {
			ref.current?.focus();
		},
	});

	return (
		<div {...rest}>
			<WidgetBase tabIndex={0} ref={ref} id={`widget-${id}`} style={isCollapsed ? {} : { height: '100%' }}>
				<div className="d-flex align-items-center mb-s">
					<h2 className="h4">
						{title} <span style={{ fontSize: '75%' }}>({keysFocus})</span>
					</h2>
					<div className="ml-auto">
						<Button onClick={() => setIsCollapsed(val => !val)} theme="tertiary-phantom">
							<MIcon
								aria-hidden="true"
								size="1em"
								icon={isCollapsed ? 'unfold_more' : 'unfold_less'}
								className="mr-xs"
							/>
							{isCollapsed ? <>Expand ({keysExpand})</> : <>Collapse ({keysCollapse})</>}
						</Button>
					</div>
				</div>

				{isCollapsed ? null : children}
			</WidgetBase>
		</div>
	);
};

type Player = {
	name: string;
	age: number;
	country: string;
	club: string;
	pic: string;
	stats: Record<Attribute, number>;
};
enum Attribute {
	PASSING = 'passing',
	FINISHING = 'finishing',
	SPEED = 'speed',
	TACKLING = 'tackling',
	TEAMWORK = 'teamwork',
	TECHNIQUE = 'technique',
	STAMINA = 'stamina',
}

enum Club {
	Porto = 'Porto',
	Benfica = 'Benfica',
	Barcelona = 'Barcelona',
}

const INITIAL_PLAYERS: Array<Player> = [
	{
		name: 'Cristiano Ronaldo',
		age: 35,
		country: 'por',
		club: 'Juventus',
		pic: 'https://sortitoutsi.net/uploads/face/735216.png',
		stats: {
			passing: 15,
			finishing: 19,
			speed: 16,
			tackling: 8,
			teamwork: 10,
			technique: 17,
			stamina: 15,
		},
	},
	{
		name: 'Lionel Messi',
		age: 33,
		country: 'arg',
		club: 'FC Barcelona',
		pic: 'https://fmdataba.com/images/p/147073.png',
		stats: {
			passing: 20,
			finishing: 20,
			speed: 15,
			tackling: 7,
			teamwork: 14,
			technique: 20,
			stamina: 13,
		},
	},
];

export const VoiceShortcuts = () => {
	const [players, setPlayers] = React.useState<Record<Player['name'], Player>>(
		INITIAL_PLAYERS.reduce(
			(acc, p) => ({
				...acc,
				[p.name]: p,
			}),
			{},
		),
	);
	const [activePlayerName, setActivePlayerName] = React.useState<Player['name'] | null>(null);

	const sellTo = (name: Player['name'], club: Club = Club.Porto) => {
		setPlayers(oldPlayers =>
			Object.keys(oldPlayers).reduce(
				(acc, cName) => ({
					...acc,
					[cName]:
						cName === name
							? {
									...oldPlayers[cName],
									club,
							  }
							: oldPlayers[cName],
				}),
				{},
			),
		);
	};
	const increaseAttribute = (name: Player['name'], attribute: Attribute = Attribute.SPEED, value: number = 1) => {
		setPlayers(oldPlayers =>
			Object.keys(oldPlayers).reduce(
				(acc, cName) => ({
					...acc,
					[cName]:
						cName === name
							? {
									...oldPlayers[cName],
									stats: {
										...oldPlayers[cName].stats,
										[attribute]: Math.min(oldPlayers[cName].stats[attribute] + value, 20),
									},
							  }
							: oldPlayers[cName],
				}),
				{},
			),
		);
	};
	useVoiceCommand({
		id: 'sell',
		name: 'Sell to Club',
		command: 'sell to :club',
		callback: club => {
			console.log('sell to club', activePlayerName);
			if (!activePlayerName) {
				return null;
			}
			if (
				Object.values(Club)
					.map(c => c.toLowerCase())
					.includes(club.toLowerCase())
			) {
				sellTo(activePlayerName, club);
			} else {
				return null;
			}
		},
	});

	useVoiceCommand({
		id: 'set-active-player',
		name: 'Activate Player',
		command: 'activate *',
		callback: (name: string) => {
			const match = Object.keys(players).find(cName => cName.toLowerCase().includes(name.toLowerCase()));
			if (match) {
				setActivePlayerName(match);
			} else {
				return null;
			}
		},
	});

	useVoiceCommand({
		id: 'increase-attribute',
		name: 'Increase Attribute',
		command: 'increase :attribute',
		callback: attribute => {
			if (!activePlayerName) {
				return null;
			}

			if (Object.values(Attribute).includes(attribute)) {
				increaseAttribute(activePlayerName, attribute as Attribute);
			} else {
				return null;
			}
		},
	});
	useVoiceCommand({
		id: 'increase-attribute',
		name: 'Increase Attribute By',
		command: 'increase :attribute by :value',
		callback: (attribute, value) => {
			if (!activePlayerName) {
				return null;
			}

			if (Object.values(Attribute).includes(attribute)) {
				const valN = parseInt(value || '1', 10);
				if (Number.isNaN(valN)) {
					return null;
				}
				increaseAttribute(activePlayerName, attribute as Attribute, valN);
			} else {
				return null;
			}
		},
	});

	useVoiceCommand({
		id: 'decrease-attribute',
		name: 'Decrease Attribute',
		command: 'decrease :attribute',
		callback: attribute => {
			if (!activePlayerName) {
				return null;
			}

			if (Object.values(Attribute).includes(attribute)) {
				increaseAttribute(activePlayerName, attribute as Attribute, -1);
			} else {
				return null;
			}
		},
	});
	useVoiceCommand({
		id: 'decrease-attribute',
		name: 'Decrease Attribute By',
		command: 'decrease :attribute by :value',
		callback: (attribute, value) => {
			if (!activePlayerName) {
				return null;
			}

			if (Object.values(Attribute).includes(attribute)) {
				const valN = parseInt(value || '1', 10);
				if (Number.isNaN(valN)) {
					return null;
				}
				increaseAttribute(activePlayerName, attribute as Attribute, -valN);
			} else {
				return null;
			}
		},
	});

	return (
		<>
			<div
				style={{
					display: 'grid',
					gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
					gridTemplateRows: 'repeat(2, minmax(0, 1fr))',
					gap: '2rem',
					width: '100vw',
					height: '100vh',
					padding: '2rem',

					gridAutoFlow: 'column',
				}}
			>
				<Widget
					style={{
						gridRow: '1 / -1',
					}}
					id={1}
					title="Football Players"
				>
					<ul
						role="list"
						style={{
							margin: 0,
							padding: 0,
						}}
					>
						{Object.keys(players).map(playerName => (
							<li
								key={players[playerName]?.name}
								tabIndex={0}
								style={{
									display: 'flex',
									justifyContent: 'space-between',
									alignItems: 'center',
									padding: '6px 10px',
									backgroundColor: activePlayerName === playerName ? '#f1f1f1' : 'white',
								}}
								onFocus={() => setActivePlayerName(playerName)}
							>
								<span>{players[playerName]?.name}</span>
								<span>{players[playerName]?.club}</span>
							</li>
						))}
					</ul>
					{/* <Dictaphone /> */}
				</Widget>
				<Widget id={2} title="Player Details">
					{activePlayerName && players[activePlayerName] ? (
						<>
							<img src={players[activePlayerName].pic} alt={players[activePlayerName].name} />
							<dl>
								<dt>Name:</dt>
								<dd>{players[activePlayerName].name}</dd>
								<dt>Country:</dt>
								<dd>{players[activePlayerName].country.toUpperCase()}</dd>
								<dt>Age:</dt>
								<dd>{players[activePlayerName].age}</dd>
								<dt>Club:</dt>
								<dd>{players[activePlayerName].club}</dd>
							</dl>
							<ButtonGroup>
								<Button onClick={() => sellTo(activePlayerName)}>Sell to Porto</Button>
								<Button onClick={() => sellTo(activePlayerName, Club.Benfica)}>Sell to Benfica</Button>
								<Button onClick={() => sellTo(activePlayerName, Club.Barcelona)}>
									Sell to Barcelona
								</Button>
							</ButtonGroup>
						</>
					) : (
						<span>Select a player</span>
					)}
				</Widget>
				<Widget id={3} title="Statistics">
					{activePlayerName && players[activePlayerName] ? (
						<>
							<dl>
								<dt>passing</dt>
								<dd>
									<div className="d-flex justify-content-between mb-xs">
										{players[activePlayerName].stats.passing}
										<div>
											<Button
												theme="tertiary"
												onClick={() =>
													increaseAttribute(activePlayerName, Attribute.PASSING, 1)
												}
											>
												+1
											</Button>
											<Button
												theme="tertiary"
												onClick={() =>
													increaseAttribute(activePlayerName, Attribute.PASSING, 5)
												}
											>
												+5
											</Button>
											<Button
												theme="tertiary"
												onClick={() =>
													increaseAttribute(activePlayerName, Attribute.PASSING, -1)
												}
											>
												-1
											</Button>
											<Button
												theme="tertiary"
												onClick={() =>
													increaseAttribute(activePlayerName, Attribute.PASSING, -5)
												}
											>
												-5
											</Button>
										</div>
									</div>

									<div
										style={{
											width: `${(players[activePlayerName].stats.passing / 20) * 100}%`,
											height: '1rem',
											backgroundColor: '#ddd',
										}}
									/>
								</dd>
								<dt>finishing</dt>
								<dd>
									<div className="d-flex justify-content-between mb-xs">
										{players[activePlayerName].stats.finishing}
										<div>
											<Button
												theme="tertiary"
												onClick={() =>
													increaseAttribute(activePlayerName, Attribute.FINISHING, 1)
												}
											>
												+1
											</Button>
											<Button
												theme="tertiary"
												onClick={() =>
													increaseAttribute(activePlayerName, Attribute.FINISHING, 5)
												}
											>
												+5
											</Button>
											<Button
												theme="tertiary"
												onClick={() =>
													increaseAttribute(activePlayerName, Attribute.FINISHING, -1)
												}
											>
												-1
											</Button>
											<Button
												theme="tertiary"
												onClick={() =>
													increaseAttribute(activePlayerName, Attribute.FINISHING, -5)
												}
											>
												-5
											</Button>
										</div>
									</div>
									<div
										style={{
											width: `${(players[activePlayerName].stats.finishing / 20) * 100}%`,
											height: '1rem',
											backgroundColor: '#ddd',
										}}
									/>
								</dd>
								<dt>speed</dt>
								<dd>
									<div className="d-flex justify-content-between mb-xs">
										{players[activePlayerName].stats.speed}
										<div>
											<Button
												theme="tertiary"
												onClick={() => increaseAttribute(activePlayerName, Attribute.SPEED, 1)}
											>
												+1
											</Button>
											<Button
												theme="tertiary"
												onClick={() => increaseAttribute(activePlayerName, Attribute.SPEED, 5)}
											>
												+5
											</Button>
											<Button
												theme="tertiary"
												onClick={() => increaseAttribute(activePlayerName, Attribute.SPEED, -1)}
											>
												-1
											</Button>
											<Button
												theme="tertiary"
												onClick={() => increaseAttribute(activePlayerName, Attribute.SPEED, -5)}
											>
												-5
											</Button>
										</div>
									</div>
									<div
										style={{
											width: `${(players[activePlayerName].stats.speed / 20) * 100}%`,
											height: '1rem',
											backgroundColor: '#ddd',
										}}
									/>
								</dd>
								<dt>tackling</dt>
								<dd>
									<div className="d-flex justify-content-between mb-xs">
										{players[activePlayerName].stats.tackling}
										<div>
											<Button
												theme="tertiary"
												onClick={() =>
													increaseAttribute(activePlayerName, Attribute.TACKLING, 1)
												}
											>
												+1
											</Button>
											<Button
												theme="tertiary"
												onClick={() =>
													increaseAttribute(activePlayerName, Attribute.TACKLING, 5)
												}
											>
												+5
											</Button>
											<Button
												theme="tertiary"
												onClick={() =>
													increaseAttribute(activePlayerName, Attribute.TACKLING, -1)
												}
											>
												-1
											</Button>
											<Button
												theme="tertiary"
												onClick={() =>
													increaseAttribute(activePlayerName, Attribute.TACKLING, -5)
												}
											>
												-5
											</Button>
										</div>
									</div>
									<div
										style={{
											width: `${(players[activePlayerName].stats.tackling / 20) * 100}%`,
											height: '1rem',
											backgroundColor: '#ddd',
										}}
									/>
								</dd>
								<dt>teamwork</dt>
								<dd>
									<div className="d-flex justify-content-between mb-xs">
										{players[activePlayerName].stats.teamwork}
										<div>
											<Button
												theme="tertiary"
												onClick={() =>
													increaseAttribute(activePlayerName, Attribute.TEAMWORK, 1)
												}
											>
												+1
											</Button>
											<Button
												theme="tertiary"
												onClick={() =>
													increaseAttribute(activePlayerName, Attribute.TEAMWORK, 5)
												}
											>
												+5
											</Button>
											<Button
												theme="tertiary"
												onClick={() =>
													increaseAttribute(activePlayerName, Attribute.TEAMWORK, -1)
												}
											>
												-1
											</Button>
											<Button
												theme="tertiary"
												onClick={() =>
													increaseAttribute(activePlayerName, Attribute.TEAMWORK, -5)
												}
											>
												-5
											</Button>
										</div>
									</div>
									<div
										style={{
											width: `${(players[activePlayerName].stats.teamwork / 20) * 100}%`,
											height: '1rem',
											backgroundColor: '#ddd',
										}}
									/>
								</dd>
								<dt>technique</dt>
								<dd>
									<div className="d-flex justify-content-between mb-xs">
										{players[activePlayerName].stats.technique}
										<div>
											<Button
												theme="tertiary"
												onClick={() =>
													increaseAttribute(activePlayerName, Attribute.TECHNIQUE, 1)
												}
											>
												+1
											</Button>
											<Button
												theme="tertiary"
												onClick={() =>
													increaseAttribute(activePlayerName, Attribute.TECHNIQUE, 5)
												}
											>
												+5
											</Button>
											<Button
												theme="tertiary"
												onClick={() =>
													increaseAttribute(activePlayerName, Attribute.TECHNIQUE, -1)
												}
											>
												-1
											</Button>
											<Button
												theme="tertiary"
												onClick={() =>
													increaseAttribute(activePlayerName, Attribute.TECHNIQUE, -5)
												}
											>
												-5
											</Button>
										</div>
									</div>
									<div
										style={{
											width: `${(players[activePlayerName].stats.technique / 20) * 100}%`,
											height: '1rem',
											backgroundColor: '#ddd',
										}}
									/>
								</dd>
								<dt>stamina</dt>
								<dd>
									<div className="d-flex justify-content-between mb-xs">
										{players[activePlayerName].stats.stamina}
										<div>
											<Button
												theme="tertiary"
												onClick={() =>
													increaseAttribute(activePlayerName, Attribute.STAMINA, 1)
												}
											>
												+1
											</Button>
											<Button
												theme="tertiary"
												onClick={() =>
													increaseAttribute(activePlayerName, Attribute.STAMINA, 5)
												}
											>
												+5
											</Button>
											<Button
												theme="tertiary"
												onClick={() =>
													increaseAttribute(activePlayerName, Attribute.STAMINA, -1)
												}
											>
												-1
											</Button>
											<Button
												theme="tertiary"
												onClick={() =>
													increaseAttribute(activePlayerName, Attribute.STAMINA, -5)
												}
											>
												-5
											</Button>
										</div>
									</div>
									<div
										style={{
											width: `${(players[activePlayerName].stats.stamina / 20) * 100}%`,
											height: '1rem',
											backgroundColor: '#ddd',
										}}
									/>
								</dd>
							</dl>
							<Button onClick={() => increaseAttribute(activePlayerName)}>Increase Speed</Button>
						</>
					) : (
						<span>Select a player</span>
					)}
				</Widget>
			</div>
		</>
	);
};
VoiceShortcuts.decorators = [
	Story => (
		<KeyboardShortcutsProvider
			allShortcuts={[
				{
					id: 'W1',
					name: `Go to Players`,
					initialKeys: 'alt+1',
				},
				{
					id: 'W2',
					name: `Go to Details`,
					initialKeys: 'alt+2',
				},
				{
					id: 'W3',
					name: `Go to Statistics`,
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
				{
					id: 'porto',
					name: `Sell to Porto`,
					initialKeys: 'ctrl+p',
				},
			]}
		>
			<VoiceCommandsProvider>
				<Story />
			</VoiceCommandsProvider>
		</KeyboardShortcutsProvider>
	),
];
