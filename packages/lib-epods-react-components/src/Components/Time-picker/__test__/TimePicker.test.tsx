import React, { useState } from 'react';
import { render, screen, fireEvent, cleanup } from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';

import { Dropdown } from '../../Dropdown';

import { wrappedWithTheme } from '../../../Utilities/test/test-utils';
import { MIcon } from '../../Icon';
import { Label } from '../../Typography';
import { TimePicker, TimePickerProps } from '../';
import { TYPE, SIZE } from '../types';
import { overrides as customOverrides } from '../overrides';


describe('TimePicker component', () => {

    afterEach(cleanup);
    expect.extend(toHaveNoViolations);

    const TimePicker24Format = wrappedWithTheme(
        <div style={{ maxWidth: '450px', height: '250px' }}>
            <Label for="tp-test" className="mb-s">TimePicker Test:</Label>
            <TimePicker
                id="tp-test"
                format="24"
                data-testId="epo-time"
            />
        </div>
    );

    test('is rendered with default props', () => {
        const TimePickerDefault = wrappedWithTheme(
            <div style={{ maxWidth: '450px', height: '250px' }}>
                <Label for="tp-example" className="mb-s">Experimental TimePicker:</Label>
                <TimePicker
                    id="tp-example"
                />
            </div>

        );
        render(<TimePickerDefault />);
    });

    test('should be rendered with 24 hour format', () => {
        const { container } = render(<TimePicker24Format />);

        // element where aria-label CONTAINS *= 24-hour format is in document
        expect(container.querySelector('[aria-label*="24-hour format"]')).toBeInTheDocument();
    });

    test('should have dropdown closed when rendered and arrow down icon', () => {
        const { container } = render(<TimePicker24Format />);
        expect(container.querySelector('[aria-expanded="false"]')).toBeInTheDocument();
        expect(screen.getByTestId('epo-time').getElementsByClassName('icon-keyboard_arrow_down')[0]).toBeInTheDocument();
    });

    xtest('should expand dropdown when clicked and arrow up icon', async () => {
        render(<TimePicker24Format />);
        await fireEvent.click(screen.getByTestId('epo-time').getElementsByClassName('icon-keyboard_arrow_down')[0]);
        expect(screen.getByText('00:00')).toBeInTheDocument();
        // bugged, waiting for fix to test
        expect(screen.getByTestId('epo-time').getElementsByClassName('icon-keyboard_arrow_up')[0]).toBeInTheDocument();

        //expect(container.querySelector('.icon-keyboard_arrow_down')).toBeInTheDocument();
    });

    test('types', () => {
        const type = TYPE;
        const size = SIZE;
        console.log(type)
        console.log(size)
    });

    test('overrides', () => {
        const props = {
            searchable: true,
            multi: true,
            preset: "multi"
        }

        customOverrides(props, true, true, "test", "testcss")
    });
});
