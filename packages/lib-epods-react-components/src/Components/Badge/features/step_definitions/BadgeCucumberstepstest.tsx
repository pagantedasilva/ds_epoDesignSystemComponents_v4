import { defineFeature, loadFeature } from 'jest-cucumber';
//import sum from '../../utils/sum';
import { Badge } from '../../index';

const feature = loadFeature('src/Components/Badge/features/Badge.feature');
let badge: typeof Badge;

defineFeature(feature, test => {
	test('Badge - background & text colour', ({ given, and, when, then }) => {
		//let badge: typeof Badge;
		//let badge: object;

		given('DS UI Kit v 2.0 is open', (badge: typeof Badge) => {
			//badge.equal(givenBadgeObj);
			expect(badge).not.toBeNull();
		});
		and('User has access rights', () => {});

		//when('User selects Badge in Variant', (badgeVariant: string) => {
		when(/^User selects Badge in variant (.*)$/, (badgeVariant: string) => {
			badgeVariant = 'Default';
		});

		//then('Badge is displayed in Background Colour', (badgeBackgroundColour: string, badgeTextColour: string, badgeTextAlign: string) => {
		then(
			/^Badge is displayed in Background Colour (.*)$/,
			(badgeBackgroundColour: string, badgeTextColour: string, badgeTextAlign: string) => {
				badgeBackgroundColour = 'Light Green/700';
				badgeTextColour = 'White';
				badgeTextAlign = 'Center';
			},
		);
		//and('Badge displays text', () => {});
		and(/^Badge displays text "(.*)" with$/, (arg0, table) => {});
	});

	test('Badge - Viewport', ({ given, and, when, then }) => {
		//let viewportTable = {
		let sizes: [
			{ id: 1; deviceSize: 'Computer'; badgeSize: 'XXL' },
			{ id: 2; deviceSize: 'Laptop'; badgeSize: 'XL2' },
			{ id: 3; deviceSize: 'Tablet'; badgeSize: 'LG' },
		];
		//};
		//console.log(viewportTable(sizes[id(2)]));
		//console.log('CONSOLE.LOG sizes table: ' + sizes);

		given('DS UI Kit v 2.0 is open', (badge: typeof Badge) => {
			//badge.equal(givenBadgeObj);
			expect(badge).not.toBeNull();
		});
		and('User has access rights', () => {});

		given('User uses Device', (deviceSize: string) => {
			//deviceSize == viewportTable[2];
		});

		when('User selects Badge with', table => {
			table.forEach((row: { TaskName: any; Priority: any }) => {
				badge.add({
					name: row.TaskName,
					priority: row.Priority,
				});
			});
		});

		then('Badge is displayed with', table => {});
	});
});

/*
defineFeature(feature, test => {
	test('adds x + y to equal sum', ({ given, when, then }) => {
		let x: number; let z: number;

		given(/^x is (.*)$/, (givenXStr: string) => {
			const givenX = parseInt(givenXStr, 10); x = givenX;
		});

		when(/^add (.*)$/, (givenYStr: string) => {
			const givenY = parseInt(givenYStr, 10); z = sum(x, givenY);
		});

		then(/^the sum is (.*)$/, (givenSumStr: string) => {
			const givenSum = parseInt(givenSumStr, 10); expect(z).toBe(givenSum);
		});
	});
});
*/
