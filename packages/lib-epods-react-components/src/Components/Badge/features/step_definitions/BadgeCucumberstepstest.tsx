import { defineFeature, loadFeature } from 'jest-cucumber';
import { Badge } from '../../index';

const feature = loadFeature('../../Components/Badge/features/Badge.feature');
let badge: typeof Badge;

defineFeature(feature, test => {
	test('Badge - background & text colour', ({ given, and, when, then }) => {
		given('DS UI Kit v 2.0 is open', (badge: typeof Badge) => {
			expect(badge).not.toBeNull();
		});
		and('User has access rights', () => {});

		when(/^User selects Badge in variant (.*)$/, (badgeVariant: string) => {
			badgeVariant = 'Default';
		});

		then(
			/^Badge is displayed in Background Colour (.*)$/,
			(badgeBackgroundColour: string, badgeTextColour: string, badgeTextAlign: string) => {
				badgeBackgroundColour = 'Light Green/700';
				badgeTextColour = 'White';
				badgeTextAlign = 'Center';
			},
		);
		and(/^Badge displays text "(.*)" with$/, (arg0, table) => {});
	});

	test('Badge - Viewport', ({ given, and, when, then }) => {
		given('DS UI Kit v 2.0 is open', (badge: typeof Badge) => {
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
