import React from 'react';
import { render, screen, fireEvent, cleanup } from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';
import { Accordion } from '../';
import { StatefulPanel } from '../../Panel';
import { wrappedWithTheme } from '../../../Utilities/test/test-utils';
import { MIcon } from '../../Icon';

describe('Accordion component', () => {
    const AccordionComponent = wrappedWithTheme(
        <div style={{ width: '400px', marginLeft: '40px' }}>
            <Accordion id="epo-accordion" data-testId="accordion-test" onChange={({ expanded }: any) => console.log(expanded)} accordion={false}>
                <StatefulPanel accordionList title="Panel 1">
                    Content 1
                </StatefulPanel>
                <StatefulPanel accordionList title="Panel 2">
                    Content 2
                </StatefulPanel>
                <StatefulPanel accordionList title="Panel 3">
                    Content 3
                </StatefulPanel>
            </Accordion>
        </div>
    );

    afterEach(cleanup);
    expect.extend(toHaveNoViolations);

    test('has no a11y errors', async () => {
        const { container } = render(<AccordionComponent />);
        const results = await axe(container);
        expect(results).toHaveNoViolations();
    });

    test('should be rendered with closed panels', () => {
        render(<AccordionComponent />);

        expect(screen.getByText('Panel 1')).toBeInTheDocument();
        expect(screen.getByText('Panel 2')).toBeInTheDocument();
        expect(screen.getByText('Panel 3')).toBeInTheDocument();
        expect(screen.queryByText('Content 1')).not.toBeInTheDocument();
        expect(screen.queryByText('Content 2')).not.toBeInTheDocument();
        expect(screen.queryByText('Content 3')).not.toBeInTheDocument();
    });

    xtest('should change arrow icon down to arrow up when clicked/expanded', async () => {
        render(<AccordionComponent />);
        // FIXME can't catch the arrows, the rest works :)
        expect(screen.getByTestId('accordion-test').getElementsByClassName('icon-keyboard_arrow_down')[0]).toBeInTheDocument();

        await fireEvent.click(screen.getByText('Panel 1'));

        expect(screen.getByText('Content 1')).toBeInTheDocument();
        expect(screen.getByTestId('accordion-test').getElementsByClassName('icon-keyboard_arrow_up')[0]).toBeInTheDocument();
    });

    xtest('should change arrow icon up to arrow down when clicked/closed', async () => {
        render(<AccordionComponent />);
        await fireEvent.click(screen.getByText('Panel 1'));
        expect(screen.getByTestId('accordion-test').getElementsByClassName('icon-keyboard_arrow_up')[0]).toBeInTheDocument();

        await fireEvent.click(screen.getByText('Panel 1'));

        expect(screen.queryByText('Content 1')).not.toBeInTheDocument();
        expect(screen.getByTestId('accordion-test').getElementsByClassName('icon-keyboard_arrow_down')[0]).toBeInTheDocument();
    });
});