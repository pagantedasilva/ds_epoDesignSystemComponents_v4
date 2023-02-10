import React from 'react';
import { wrappedWithTheme } from '../../../Utilities/test/test-utils';
import { render, cleanup, screen } from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';
import { Examiner } from '..';

describe('Examiner component', () => {
	const ExaminerDefault = wrappedWithTheme(
		<Examiner name="Justin Case" code='DS' data-testid="epo-examiner" letterBreak ></Examiner>
	);

	afterEach(cleanup);
	expect.extend(toHaveNoViolations);

    test('has no a11y errors', async () => {
		const { container } = render(<ExaminerDefault />);
		const results = await axe(container);
		expect(results).toHaveNoViolations();
	});

    test('is rendered', ()=>{
        const { container } = render(<ExaminerDefault />);
		expect(container).toMatchSnapshot();
    })
    
	test('is rendered empty', ()=>{
        render(<Examiner data-testid="epo-examiner" ></Examiner>);
		expect(screen.getByText('EXA')).not.toBeInTheDocument();
    })

    xtest('should have line-break style when letterBreak is true', ()=>{
        const { container } = render(<ExaminerDefault />);        
        console.log(container.querySelector('p')?.outerHTML)
        expect(screen.getByText('Justin Case')).toHaveAttribute('line-break', 'anywhere')
    })

	//render w truncate control and resize
});