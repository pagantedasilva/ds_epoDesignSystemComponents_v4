export type VoiceShortcutAction = {
	id: string;
	name: string;
	command: string | string[];
	callback: Function;
};

export const VOICE_SHORTCUTS: VoiceShortcutAction[] = [
	{
		id: 'ADITION',
		name: 'Add two numbers',
		command: 'calculate :num1 :action :num2',
		callback: (num1: any, action: any, num2: any) => {
			const n1 = parseInt(num1, 10);
			const n2 = parseInt(num2, 10);

			if (action === '+') {
				alert(`The answer is ${n1 + n2}`);
			} else if (action === '-') {
				alert(`The answer is ${n1 - n2}`);
			} else if (action === '*') {
				alert(`The answer is ${n1 * n2}`);
			} else if (action === '/') {
				alert(`The answer is ${n1 / n2}`);
			}
		},
	},
	{
		id: 'COLLEAGUE_LOCATION',
		name: 'Colleague Location',
		command: `where is :colleague based`,
		callback: (colleague: any) => {
			if (COLLEAGUES[colleague]) {
				alert(`${colleague} is based in ${COLLEAGUES[colleague]}.`);
			} else {
				alert(`We don't know where ${colleague} is based.`);
			}
		},
	},
];

const COLLEAGUES: Record<string, string> = {
	Pedro: 'Munich',
	Joao: 'Porto',
	Manuel: 'Barcelona',
	Larry: 'London',
	Marcus: 'Pyrbaum',
};
