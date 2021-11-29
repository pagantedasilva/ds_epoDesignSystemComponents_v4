import React from 'react';
import { render, screen, fireEvent, cleanup } from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';
import { Dropdown, TestDropdown } from '../';
import { wrappedWithTheme } from '../../../Utilities/test/test-utils';
import { MIcon } from '../../Icon';

describe('DropDown component', () => {
	let options = [
		{ label: 'AntiqueWhite', id: '#FAEBD7' },
		{ label: 'Aqua', id: '#00FFFF' },
		{ label: 'Aquamarine', id: '#7FFFD4' },
		{ label: 'Azure', id: '#F0FFFF' },
		{ label: 'Beige', id: '#F5F5DC' },
	];

	afterEach(cleanup);
	expect.extend(toHaveNoViolations);

	xtest('has no a11y errors', async () => {
		const { container } = render(<TestDropdown />);
		const results = await axe(container);
		expect(results).toHaveNoViolations();
	});

	test('is rendered', () => {
		const onChange = jest.fn();

		const DPComponent = wrappedWithTheme(
			<Dropdown
				id="epo-dropdown-97586"
				value={[{ label: 'Azure', id: '#F0FFFF' }]}
				onChange={onChange}
				options={options}
			/>,
		);
		render(<DPComponent />);

		expect(screen.getByText('Azure')).toBeInTheDocument();
		expect(screen.getByTitle('Clear value')).toBeInTheDocument();
	});

	test('renders the list of items', async () => {
		const onChange = jest.fn();

		const DPComponent = wrappedWithTheme(
			<Dropdown
				id="epo-dropdown-97586"
				value={[{ label: 'Azure', id: '#F0FFFF' }]}
				onChange={onChange}
				options={options}
			/>,
		);

		render(<DPComponent />);
		const azureElement = screen.getByText('Azure');
		await fireEvent.click(azureElement);

		expect(screen.getByText('AntiqueWhite')).toBeInTheDocument();
		expect(screen.getByText('Aqua')).toBeInTheDocument();
		expect(screen.getByText('Aquamarine')).toBeInTheDocument();
		expect(azureElement).toBeInTheDocument();
		expect(screen.getByText('Beige')).toBeInTheDocument();
	});

	test('lets the user to select a value', async () => {
		const onChange = jest.fn();

		const DPComponent = wrappedWithTheme(
			<Dropdown
				id="epo-dropdown-97586"
				value={[{ label: 'Azure', id: '#F0FFFF' }]}
				onChange={onChange}
				options={options}
			/>,
		);
		render(<DPComponent />);

		const azureElement = screen.getByText('Azure');

		await fireEvent.click(azureElement);
		expect(azureElement).toBeInTheDocument();

		await fireEvent.click(screen.getByText('Aquamarine'));
		expect(onChange).toHaveBeenCalledTimes(1);
	});

	test('in multi select mode', async () => {
		const onChange = jest.fn();

		const DPComponent = wrappedWithTheme(
			<Dropdown
				id="epo-dropdown-97586"
				value={[{ label: 'Azure', id: '#F0FFFF' }]}
				preset={'multi'}
				onChange={onChange}
				options={options}
			/>,
		);
		render(<DPComponent />);

		expect(screen.getByText('Item selected')).toBeInTheDocument();
		expect(screen.getByText('1')).toBeInTheDocument();

		await fireEvent.click(screen.getByText('Item selected'));
		expect(screen.getByText('Beige')).toBeInTheDocument();
	});

	xtest('in multi select mode with tags', async () => { //TODO: review v3.0
		const onChange = jest.fn();

		const DPComponent = wrappedWithTheme(
			<Dropdown
				id="epo-dropdown-97586"
				value={[{ label: 'Azure', id: '#F0FFFF' }]}
				preset={'multi-tags'}
				onChange={onChange}
				options={options}
			/>,
		);
		render(<DPComponent />);

		expect(screen.getByText('Azure')).toBeInTheDocument();
		expect(screen.getByText('clear')).toBeInTheDocument();

		await fireEvent.click(screen.getByText('keyboard_arrow_down'));
		expect(screen.getByText('Aqua')).toBeInTheDocument();
		await fireEvent.click(screen.getByLabelText('Selected Azure.'));
		expect(screen.getByText('Aqua')).toBeInTheDocument();
		expect(screen.getAllByRole('option')[2]).toBeInTheDocument();
	});

	xtest('with status check before', async () => {
		const onChange = jest.fn();

		const beforeOptions = {
			default: (
				<span style={{ paddingRight: '0.8rem' }}>
					<MIcon icon="check" color="transparent" />
				</span>
			),
			selected: (
				<span style={{ paddingRight: '0.8remremrem' }}>
					{/* <MIcon icon="check" color="var(--epods--color-primary)" /> */}
					<MIcon icon="check" color="var(--epods--color-text-primary-action)" />
				</span>
			),
		};

		const DPComponent = wrappedWithTheme(
			<Dropdown
				id="epo-dropdown-97586"
				value={[{ label: 'Azure', id: '#F0FFFF' }]}
				searchable={false}
				clearable={false}
				itemBefore={beforeOptions}
				onChange={onChange}
				options={options}
			/>,
		);
		/* const { getAllByText } = render(<DPComponent />);

		expect(screen.getByText('Azure')).toBeInTheDocument();
		await fireEvent.click(screen.getByText('keyboard_arrow_down'));

		expect(screen.getByText('AntiqueWhite')).toBeInTheDocument();
		expect(getAllByText('check')[0]).toBeInTheDocument(); */
		render(<DPComponent />);

		await fireEvent.click(screen.getByText('Azure'));
		expect(screen.getByText('AntiqueWhite')).toBeInTheDocument();
		expect(screen.getAllByRole('option')[0]).toBeInTheDocument();
	});

	xtest('with item after', async () => {
		const onChange = jest.fn();
		const afterOptions = (color: string) => ({
			backgroundColor: color,
		});

		const options = [
			{
				label: 'BAliceBlue',
				id: '#F0F8FF',
				after: (
					<>
						<span style={afterOptions('#F0F8FF')}></span> #00FFFF
					</>
				),
			},
			{
				label: 'AntiqueWhite',
				id: '#FAEBD7',
				after: (
					<>
						<span style={afterOptions('#FAEBD7')}></span> #00FFFF
					</>
				),
			},
			{
				label: 'Aqua',
				id: '#00FFFF',
				after: (
					<>
						<span style={afterOptions('#00FFFF')}></span> #00FFFF
					</>
				),
			},
			{
				label: 'Aquamarine',
				id: '#7FFFD4',
				after: (
					<>
						<span style={afterOptions('#7FFFD4')}></span> #7FFFD4
					</>
				),
			},
			{
				label: 'Azure',
				id: '#F0FFFF',
				after: (
					<>
						<span style={afterOptions('#F0FFFF')}></span> #F0FFFF
					</>
				),
			},
			{
				label: 'Beige',
				id: '#F5F5DC',
				after: (
					<>
						<span style={afterOptions('#F5F5DC')}></span> #F5F5DC
					</>
				),
			},
		];

		const DPComponent = wrappedWithTheme(
			<Dropdown
				id="epo-dropdown-97586"
				value={[{ label: 'Azure', id: '#F0FFFF' }]}
				searchable={false}
				clearable={false}
				onChange={onChange}
				options={options}
			/>,
		);
		render(<DPComponent />);

		/* expect(screen.getByText('Azure')).toBeInTheDocument();
		await fireEvent.click(screen.getByText('keyboard_arrow_down'));

		expect(screen.getByText('Beige')).toBeInTheDocument();
		expect(screen.getByText('#F5F5DC')).toBeInTheDocument();
	}); */
		await fireEvent.click(screen.getByText('Azure'));

		expect(screen.getByText('Beige')).toBeInTheDocument();
		expect(screen.getByText('#F5F5DC')).toBeInTheDocument();
	});

	

	xtest('is rendered with base icons', async () => {
		const onChange = jest.fn();

		const DPComponent = wrappedWithTheme(
			<Dropdown
				id="epo-dropdown-97586"
				value={[{ label: 'Azure', id: '#F0FFFF' }]}
				onChange={onChange}
				options={options}
			/>,
		);
		render(<DPComponent />);

		expect(screen.getByText('keyboard_arrow_down')).toBeInTheDocument();
		await fireEvent.click(screen.getByText('keyboard_arrow_down'));
		expect(screen.getByText('keyboard_arrow_up')).toBeInTheDocument();
	});

	//TODO: review v3 merge
	xtest('is rendered with search base icon', async () => {
		const onChange = jest.fn();

		const DPComponent = wrappedWithTheme(
			<Dropdown
				id="epo-dropdown-97586"
				value={[{ label: 'Azure', id: '#F0FFFF' }]}
				onChange={onChange}
				options={options}
				type="search"
			/>,
		);
		render(<DPComponent />);

		expect(screen.getByText('Azure')).toBeInTheDocument();
		//expect(screen.getByText('#F0FFFF')).toBeInTheDocument();		
		expect(screen.getByText('search')).toBeInTheDocument();
	});
});
