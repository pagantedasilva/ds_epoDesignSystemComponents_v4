import React from 'react';
import { render } from '@testing-library/react';

import { wrappedWithTheme } from '../../../Utilities/test/test-utils';
import { Card } from '../';
import { CardFooter } from '../view';
import { Badge } from '../../Badge';
import { Button } from '../../Button';

describe('Card component', () => {
	test('is rendered without icon', () => {
		const CardWithTheme = wrappedWithTheme(<Card data-testid="epo-card" />);
		const { getByTestId } = render(<CardWithTheme />);
		expect(getByTestId('epo-card')).toMatchSnapshot();
	});

	test('is rendered with icon', () => {
		const CardWithTheme = wrappedWithTheme(<Card data-testid="epo-card-icon" icon="home" />);

		const { container } = render(<CardWithTheme />);
		const cardParent = container.firstChild;
		const card = cardParent?.firstChild;

		expect(container).toBeInTheDocument();
		expect(cardParent).toBeInTheDocument();
		expect(cardParent).not.toHaveClass();
		expect(card).toHaveClass('epo_bq epo_br epo-icons icon-home');
		expect(card).toHaveClass(
			'epo_ae epo_af epo_ag epo_ah epo_ai epo_aj epo_ak epo_al epo_am epo_an epo_ao epo_ap epo_aq epo_ar epo_as epo_at epo_au epo_av epo_aw epo_ax epo_ay epo_az epo_b0 epo_b1',
		);
	});

	const CustomCardTitle = (
		<div style={{ display: 'flex' }}>
			<div>Card title</div>
			<Badge className="ml-s" theme="grey">
				1
			</Badge>
		</div>
	);

	test('is rendered with react node body', () => {
		const CardWithTheme = wrappedWithTheme(
			<Card
				data-testid="epo-card-react-node"
				header={CustomCardTitle}
				icon={
					<div
						style={{
							width: '24px',
							height: '24px',
							background: '#999',
							border: '1px solid #222',
							borderRadius: '50%',
							marginRight: '16px',
						}}
					></div>
				}
			/>,
		);
		const { getByTestId } = render(<CardWithTheme />);
		expect(getByTestId('epo-card-react-node')).toMatchSnapshot();
	});

	test('is rendered with thumbnail', () => {
		const CardWithTheme = wrappedWithTheme(
			<Card data-testid="epo-card-thumbnail" header={CustomCardTitle}>
				<div style={{ display: 'flex', justifyContent: 'space-between' }}>
					<p>
						Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut
						labore et dolore elitmagna aliqua ut labore et dolor eiusmod.
					</p>
					<img width="250px" className="ml-s" src="https://picsum.photos/130" alt="card-with-thumbnail" />
				</div>
				<CardFooter>
					<Button theme="secondary">
						<span
							style={{
								fontWeight: 600,
								fontFamily: 'var(--epods--font-secondary)',
								fontSize: 'var(--epods--font-size-link)',
							}}
						>
							Button
						</span>
					</Button>
				</CardFooter>
			</Card>,
		);
		const { getByTestId } = render(<CardWithTheme />);
		expect(getByTestId('epo-card-thumbnail')).toMatchSnapshot();
	});
});
