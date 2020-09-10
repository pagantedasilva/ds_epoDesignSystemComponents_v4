/* eslint-disable @typescript-eslint/no-unused-vars */
import React from 'react';
import { storiesOf } from '@storybook/react';
import { Provider as StyletronProvider } from 'styletron-react';
import { DossierInput, DocDossierInput } from '../../..';
import { Notification as EpoNotification } from '../../..';
import { State, Store } from '@sambego/storybook-state';

import { boolean } from '@storybook/addon-knobs';

import { Client as Styletron } from 'styletron-engine-atomic';
export const engine = new Styletron({ prefix: 'epo-dinput-' });

export default {
	title: 'Dossier input',
};

const lopt: { label: string; id: string }[] = [];

const store = new Store({
	loading: false,
	showNotification: false,
	lazyOpt: lopt,
});

const data = [
	{ label: 'Ethel', id: 'Ethel' },
	{ label: 'Irwin', id: 'Irwin' },
	{ label: 'Kathrine', id: 'Kathrine' },
	{ label: 'Zimmerman', id: 'Zimmerman' },
	{ label: 'Maryann', id: 'Maryann' },
	{ label: 'Nikki', id: 'Nikki' },
	{ label: 'Dale', id: 'Dale' },
	{ label: 'Cummings', id: 'Cummings' },
	{ label: 'Duran', id: 'Duran' },
	{ label: 'Karin', id: 'Karin' },
	{ label: 'Buck', id: 'Buck' },
	{ label: 'Anastasia', id: 'Anastasia' },
	{ label: 'Salazar', id: 'Salazar' },
	{ label: 'Weaver', id: 'Weaver' },
	{ label: 'Pratt', id: 'Pratt' },
	{ label: 'Aurora', id: 'Aurora' },
	{ label: 'Haley', id: 'Haley' },
	{ label: 'Jennifer', id: 'Jennifer' },
	{ label: 'Marsha', id: 'Marsha' },
	{ label: 'Madeleine', id: 'Madeleine' },
	{ label: 'Hobbs', id: 'Hobbs' },
	{ label: 'Flora', id: 'Flora' },
	{ label: 'Jenny', id: 'Jenny' },
	{ label: 'Bray', id: 'Bray' },
	{ label: 'Lula', id: 'Lula' },
	{ label: 'Schneider', id: 'Schneider' },
	{ label: 'Gibbs', id: 'Gibbs' },
	{ label: 'Sally', id: 'Sally' },
	{ label: 'Pansy', id: 'Pansy' },
	{ label: 'Faye', id: 'Faye' },
	{ label: 'Claudia', id: 'Claudia' },
	{ label: 'Christian', id: 'Christian' },
	{ label: 'Christy', id: 'Christy' },
	{ label: 'Harvey', id: 'Harvey' },
	{ label: 'Kelley', id: 'Kelley' },
	{ label: 'Mccarthy', id: 'Mccarthy' },
	{ label: 'Donovan', id: 'Donovan' },
	{ label: 'Tiffany', id: 'Tiffany' },
	{ label: 'Macias', id: 'Macias' },
	{ label: 'Roy', id: 'Roy' },
	{ label: 'Chandler', id: 'Chandler' },
	{ label: 'Mayo', id: 'Mayo' },
	{ label: 'Clarice', id: 'Clarice' },
	{ label: 'Susie', id: 'Susie' },
	{ label: 'Henry', id: 'Henry' },
	{ label: 'Tommie', id: 'Tommie' },
	{ label: 'Eve', id: 'Eve' },
	{ label: 'Mary', id: 'Mary' },
	{ label: 'Walls', id: 'Walls' },
	{ label: 'Donaldson', id: 'Donaldson' },
	{ label: 'Inez', id: 'Inez' },
	{ label: 'Gardner', id: 'Gardner' },
	{ label: 'Robles', id: 'Robles' },
	{ label: 'Levine', id: 'Levine' },
	{ label: 'Blackwell', id: 'Blackwell' },
	{ label: 'Arlene', id: 'Arlene' },
	{ label: 'Sophie', id: 'Sophie' },
	{ label: 'Harrington', id: 'Harrington' },
	{ label: 'Eunice', id: 'Eunice' },
	{ label: 'Osborne', id: 'Osborne' },
	{ label: 'Heather', id: 'Heather' },
	{ label: 'Fowler', id: 'Fowler' },
	{ label: 'Bertha', id: 'Bertha' },
	{ label: 'Jeanie', id: 'Jeanie' },
	{ label: 'Caldwell', id: 'Caldwell' },
	{ label: 'Tricia', id: 'Tricia' },
	{ label: 'Lynne', id: 'Lynne' },
	{ label: 'Mueller', id: 'Mueller' },
	{ label: 'Miller', id: 'Miller' },
	{ label: 'Murray', id: 'Murray' },
	{ label: 'Carlson', id: 'Carlson' },
	{ label: 'Cynthia', id: 'Cynthia' },
	{ label: 'Williamson', id: 'Williamson' },
	{ label: 'Sarah', id: 'Sarah' },
	{ label: 'Valerie', id: 'Valerie' },
	{ label: 'Justine', id: 'Justine' },
	{ label: 'Rhonda', id: 'Rhonda' },
	{ label: 'Sherri', id: 'Sherri' },
	{ label: 'Massey', id: 'Massey' },
	{ label: 'Bennett', id: 'Bennett' },
	{ label: 'Florine', id: 'Florine' },
	{ label: 'Melendez', id: 'Melendez' },
	{ label: 'Hutchinson', id: 'Hutchinson' },
	{ label: 'Lee', id: 'Lee' },
	{ label: 'Edwards', id: 'Edwards' },
	{ label: 'Frank', id: 'Frank' },
	{ label: 'Jefferson', id: 'Jefferson' },
	{ label: 'Kelly', id: 'Kelly' },
	{ label: 'Coleen', id: 'Coleen' },
	{ label: 'Cecile', id: 'Cecile' },
	{ label: 'Earlene', id: 'Earlene' },
	{ label: 'Velez', id: 'Velez' },
	{ label: 'Bobbi', id: 'Bobbi' },
	{ label: 'Alford', id: 'Alford' },
	{ label: 'Tanisha', id: 'Tanisha' },
	{ label: 'Obrien', id: 'Obrien' },
	{ label: 'Natasha', id: 'Natasha' },
	{ label: 'Candace', id: 'Candace' },
	{ label: 'Hudson', id: 'Hudson' },
	{ label: 'Decker', id: 'Decker' },
];

const onInputChange = (_event: React.FormEvent<HTMLInputElement>) => {
	store.set({ loading: true });
	setTimeout(function() {
		store.set({ lazyOpt: data });
		store.set({ loading: false });
	}, 800);
};

const onChange = (_params: any) => {
	console.info(_params.value);
	if (_params.value != []) {
		store.set({ loading: true });
		setTimeout(function() {
			store.set({ loading: false });
			store.set({ showNotification: true });
			const opt: { label: string; id: string }[] = [];
		}, 500);
		setTimeout(function() {
			store.set({ showNotification: false });
		}, 3000);
	}
};

const DS1 = 'DOSSIER INPUT #1';

const DS2 = 'DOSSIER INOUT #2';

const DInput = (props: any & { notify: any }) => {
	const { notify, ...rest } = props;
	return (
		<>
			<DossierInput {...rest} />
			{notify && (
				<div style={{ position: 'absolute', top: '20px', right: '-200px', width: '400px' }}>
					<EpoNotification kind="info" text={'Dossier opened'}></EpoNotification>
				</div>
			)}
		</>
	);
};

storiesOf('Search/Dossier input', module)
	.addParameters({
		info: { disable: true, inline: true, component: DInput, propTables: [DocDossierInput] },
	})
	.add('Dossier input showcase', () => (
		<>
			<StyletronProvider value={engine}>
				<h3>(Work in progress)</h3>
				<State store={store}>
					{(state: any) => {
						return (
							<>
								<DInput
									creatable={boolean('Allows try to open a non-listed element', true, DS1)}
									keepSelected={boolean('keepSelected', false, DS1)}
									lazyOptions={state.lazyOpt}
									onInputChange={onInputChange}
									loading={state.loading}
									onChange={onChange}
									notify={state.showNotification}
								/>
							</>
						);
					}}
				</State>
			</StyletronProvider>
		</>
	));
