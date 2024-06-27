import React from 'react';
import { render, screen, cleanup, fireEvent, waitFor } from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';
import { wrappedWithTheme } from '../../../Utilities/test/test-utils';
import { History } from '../index';
import { Check } from '@epo/epods-react-components/lib/Icons/Check';
import { Close } from '@epo/epods-react-components/lib/Icons/Close';
import { ArrowForward } from '@epo/epods-react-components/lib/Icons/ArrowForward';
import { RoleIndicator } from '@epo/epods-react-components/lib/Components/Role-indicator';
import TaskKeys from '../MockData/ActionStatusLabels';

import meta from '../../../meta-data.json';

describe('History with no events', () => {
	afterEach(cleanup);
	expect.extend(toHaveNoViolations);

    const onToggleHistory = jest.fn();
    const onSortOrder = jest.fn();
    const onDisplayMode = jest.fn();

    const HistoryNoEvent  = wrappedWithTheme( 
        <div>
			<History
				events={[]}
				accessTime={ Date.now() }
				sortOrderDirection={ 'asc' } // or desc
				displayMode={ 'list' } // or grid
				expanded={ false }
				onSortOrder={onSortOrder}
				onDisplayMode={onDisplayMode}
				onToggle={onToggleHistory}
				actionStatusDetails={ 'default' }
				customActionComponents={{
                    ALLOCATE:
                        <>
                            <RoleIndicator
                                className="mr-s w-auto"
                                asBadge
                                outlined={true}
                                letterBreak
                                clampLine={1}
                                clampHeight={40}
                                size="mini"
                                name='John Smith'
                                code="1E"
                                nameTooltipPlacement="right"
                                tooltipPlacement="right"
                            />
                            <RoleIndicator
                                className="mr-s w-auto"
                                asBadge
                                outlined={true}
                                letterBreak
                                clampLine={1}
                                clampHeight={40}
                                size="mini"
                                name='Jane Doe'
                                code="2E"
                                nameTooltipPlacement="right"
                                tooltipPlacement="right"
                            />
                            <RoleIndicator
                                className="w-auto"
                                asBadge
                                outlined={true}
                                letterBreak
                                clampLine={1}
                                clampHeight={40}
                                size="mini"
                                name='Mr Chairman'
                                code="CH"
                                nameTooltipPlacement="right"
                                tooltipPlacement="right"
                            />
                        </>,
                    CONFIRM_LEAD_CLASS:
                        <>
                            <Check className="icon-medium text-success" size="24px"/>
                        </>,
                    REMOVE_LEAD_CLASS_CONFIRMATION:
                    <>
                        <Close className="text-danger" size="24px" />
                    </>,
                    TRANSFER: <>
                        <RoleIndicator
                            className="w-auto"
                            asBadge
                            clampLine={1}
                            letterBreak
                            size="mini"
                            name='Team Manager'
                            code="TM"
                            outlined={true}
                            nameTooltipPlacement="right"
                            tooltipPlacement="right"
                        />
                    </>,
                    TRANSFER_MANAGER: <>
                        <RoleIndicator
                            className="w-auto"
                            asBadge
                            clampLine={1}
                            letterBreak
                            size="mini"
                            name='Lead Manager'
                            code="LM"
                            outlined={true}
                            nameTooltipPlacement="right"
                            tooltipPlacement="right"
                        />
                    </>,
                    REASSIGN_LEAD_CLASS:<>
                        <ArrowForward size="24px" style={{ color: 'var(--epods--color-bluegrey-600)' }} />
                        <Check size="24px" className="text-success" />
                    </>,
                }}
			/>
		</div>
    );

    test('should render with base elements', () => { 
        const { container } = render(<HistoryNoEvent />);
        expect(screen.getByText('Previous actions', { selector: 'h3' })).toBeInTheDocument();
        const events = container.querySelectorAll('div[tabindex="0"]');
        expect(container.querySelector(`span[data-epo="epo-badge-${meta.version}"]`)).toHaveTextContent('' + events.length); //badge must contain the number of events
        expect(screen.getByLabelText('Display list', { selector: 'button' })).toBeInTheDocument(); //#bui1__anchor
        expect(screen.getByLabelText('Display grid', { selector: 'button' })).toBeInTheDocument(); //#bui2__anchor
        expect(screen.getByLabelText('Sort Ascending', { selector: 'button' })).toBeInTheDocument(); //#bui3__anchor
        expect(screen.getByLabelText('Sort Descending', { selector: 'button' })).toBeInTheDocument(); //#bui4__anchor
        expect(screen.getByLabelText('Toggle previous actions', { selector: 'button' })).toBeInTheDocument(); //#bui5__anchor
        expect(container.querySelector('h4[data-qa="history-label"]')).not.toBeInTheDocument(); //Comment/action author
        expect(container.querySelector('span[data-qa="history-date"]')).not.toBeInTheDocument(); //Comment/action date
    });
});

// List layout
describe('History with list layout and sort descending', () => {
	afterEach(cleanup);
	expect.extend(toHaveNoViolations);

    const onToggleHistory = jest.fn( () => console.log('onToggleHistory'));
    const onSortOrder = jest.fn();
    const onDisplayMode = jest.fn();

    const HistoryListDefault  = wrappedWithTheme( 
        <div>
			<History
				events={[
                    {
                        id: ''+ Math.floor(Math.random() * 10),
                        role: 'ROLE',
                        date: new Date(),
                        type: "comment",
                        icon: "comment",
                        latest: true,
                        name: `Jean François`,
                        isCurrentUser: false,
                        note: 'Long comment Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.',
                        dissenting: true,
                        action: 'HOLD',
                        taskKey:"Default",
                        viewed: new Date(),
                    },
                    {
                        id: ''+ Math.floor(Math.random() * 10),
                        role: 'MR',
                        date: new Date(),
                        type: "comment",
                        icon: "comment",
                        latest: true,
                        name: `Jo Lean`,
                        isCurrentUser: false,
                        note: '',
                        dissenting: true,
                        action: 'BACK',
                        taskKey:"Default",
                        viewed: new Date(),
                    },
                    {
                        id: ''+ Math.floor(Math.random() * 10),
                        role: 'NA',
                        date: new Date(),
                        type: "comment",
                        icon: "comment",
                        latest: true,
                        name: `John Smith`,
                        isCurrentUser: false,
                        note: 'Short comment',// comment
                        dissenting: true,
                        action: 'CANCELLED',
                        taskKey:"Default",
                        viewed: new Date(),
                    }
                ]}
				accessTime={ Date.now() }
				sortOrderDirection={ 'desc' } // or asc (desc= recent first, asc= older first)
				displayMode={ 'list' } // or grid
				expanded={ false }
				onSortOrder={onSortOrder}
				onDisplayMode={onDisplayMode}
				onToggle={onToggleHistory}
				actionStatusDetails={TaskKeys}
			/>
		</div>
    );

    xtest('has no a11y errors', async () => {
		const { container } = render(<HistoryListDefault />);
		const results = await axe(container);
		expect(results).toHaveNoViolations();
	});

    test('should render with base elements', () => { 
        const { container } = render(<HistoryListDefault />);
        expect(screen.getByText('Previous actions', { selector: 'h3' })).toBeInTheDocument();
        expect(container.querySelector(`span[data-epo="epo-badge-${meta.version}"]`)).toBeInTheDocument(); //badge with number of events

        expect(container.querySelector('h4[data-qa="history-label"]')).toBeInTheDocument(); //Event author
        expect(container.querySelector('span[data-qa="history-date"]')).toBeInTheDocument(); //Event date

        //buttons and icons
        expect(screen.getByLabelText('Display list', { selector: 'button' })).toBeInTheDocument();
        expect(container.querySelector('button[aria-label="Display list"] div i.icon-list')).toBeInTheDocument();
        expect(screen.getByLabelText('Display grid', { selector: 'button' })).toBeInTheDocument();
        expect(container.querySelector('button[aria-label="Display grid"] div i.icon-grid_on')).toBeInTheDocument();
        expect(screen.getByLabelText('Sort Ascending', { selector: 'button' })).toBeInTheDocument();
        expect(container.querySelector('button[aria-label="Sort Ascending"] div i.icon-sort')).toBeInTheDocument();
        expect(screen.getByLabelText('Sort Descending', { selector: 'button' })).toBeInTheDocument();
        expect(container.querySelector('button[aria-label="Sort Descending"] div i.icon-sort_down')).toBeInTheDocument();
        expect(screen.getByLabelText('Toggle previous actions', { selector: 'button' })).toBeInTheDocument();
        expect(screen.getByTestId('ExpandIcon')).toBeInTheDocument();
    });

    test('should show an author and date for each event', () => {
        const { container } = render(<HistoryListDefault />);

        const events = container.querySelectorAll('div[tabindex="0"]'); // fetch all events
        //badge must contain the total number of events
        expect(container.querySelector(`span[data-epo="epo-badge-${meta.version}"]`)).toHaveTextContent('' + events.length);
        //number of lines with author names must be the same has the number os events 
        expect(container.querySelectorAll('h4[data-qa="history-label"]').length).toBe(events.length);
        //number of lines with dates must be the same has the number os events 
        expect(container.querySelectorAll('span[data-qa="history-date"]').length).toBe(events.length);
    });
    
    xtest('should render tooltip when on hover authors role', async () => { // TODO: commented for v4
        const { container } = render(<HistoryListDefault />);

        expect(container.querySelector('h4[data-qa="history-label"]')).toBeInTheDocument(); //Event author
        
        const authorRoles = screen.queryAllByText('ROLE')
        expect(authorRoles[0]).toBeInTheDocument();

        fireEvent.focus(authorRoles[0]);

        expect(screen.getByText('ROLE: Jean François')).toBeInTheDocument()
        expect(container.querySelector('div[data-epo="epo-popover-30x"]')).toBeInTheDocument()
    })

    test('should have overflow control styles on event author element and not on comments', () => {
        const { container } = render(<HistoryListDefault />);
        //found at packages\lib-epods-react-components\src\Components\History\Components\HistoryItemWrapper.tsx
        expect(container.querySelector('h4[data-qa="history-label"]')).toHaveStyle('overflow: hidden');
        expect(container.querySelector('h4[data-qa="history-label"]')).toHaveStyle('text-overflow: ellipsis');
        expect(container.querySelector('div[tabindex="0"] span')).not.toHaveStyle('overflow: hidden');
        expect(container.querySelector('div[tabindex="0"] span')).not.toHaveStyle('text-overflow: ellipsis');
    })

    test('should not have controls to expand/collapse comments on events', () => {
        render(<HistoryListDefault />);
        expect(screen.queryByLabelText('Show more', { selector: 'button' })).toBeNull();
        expect(screen.queryByLabelText('Show less', { selector: 'button' })).toBeNull();
    })
    
    test('should not show message when there are no comments on events', () => {
        render(<HistoryListDefault />);
        expect(screen.queryByText('- No Comments -')).toBeNull();
    })

    //from packages\lib-epods-react-components\src\Components\Button\styles.tsx line 354 buttonThemeToggle
    const activeButton = {
        backgroundColor: 'var(--epods--color-bg-toggle-active)',
        fill: 'var(--epods--color-text-button-toggle-active)',
        color: 'var(--epods--color-text-button-toggle-active)', // none of these are being rendered
    }
    
    const inactiveButton = {
        backgroundColor: 'var(--epods--color-bg-toggle)',
        fill: 'var(--epods--color-text-button-toggle)',
        color: 'var(--epods--color-text-button-toggle)',
    }

    test('when button Sort Descending is clicked, it should change to active state and function to change sort order should be called', () => {
        const { container } = render(<HistoryListDefault />);
        expect(container.querySelector('h4[data-qa="history-label"]')).toBeInTheDocument(); //Comment/action author
        expect(container.querySelector('span[data-qa="history-date"]')).toBeInTheDocument(); //Comment/action date
        
        //sort ascending button should be active and have according styles
        const sortAscButton = screen.getByLabelText('Sort Ascending', { selector: 'button' });
        expect(sortAscButton).toBeInTheDocument();
        expect(sortAscButton).toHaveStyle('fill:'+ activeButton.fill);
        expect(sortAscButton).toHaveStyle('backgroundColor:'+ activeButton.backgroundColor);

        //sort descending button should be inactive and have according styles
        const sortDescButton = screen.getByLabelText('Sort Descending', { selector: 'button' });
        expect(sortDescButton).toBeInTheDocument();
        expect(sortDescButton).toHaveStyle('fill:'+ inactiveButton.fill);
        expect(sortDescButton).toHaveStyle('backgroundColor:'+ inactiveButton.backgroundColor);
        
        fireEvent.click(sortDescButton);
        expect(onSortOrder).toHaveBeenCalled();
        
        //button styles should reverse
        expect(sortAscButton).toHaveStyle('fill:'+ inactiveButton.fill);
        expect(sortAscButton).toHaveStyle('backgroundColor:'+ inactiveButton.backgroundColor);
        expect(sortDescButton).toHaveStyle('fill:'+ activeButton.fill);
        expect(sortDescButton).toHaveStyle('backgroundColor:'+ activeButton.backgroundColor);
    });
    
    test('when button Display Grid is clicked, it should change to active state and function to change layout should be called', () => {
        const { container } = render(<HistoryListDefault />);
        expect(container.querySelector('h4[data-qa="history-label"]')).toBeInTheDocument(); //Comment/action author
        expect(container.querySelector('span[data-qa="history-date"]')).toBeInTheDocument(); //Comment/action date

        const listLayoutBtt = screen.getByLabelText('Display list', { selector: 'button' })
        expect(listLayoutBtt).toBeInTheDocument();
        expect(listLayoutBtt).toHaveStyle('fill:'+ activeButton.fill);
        expect(listLayoutBtt).toHaveStyle('backgroundColor:'+ activeButton.backgroundColor);

        const gridLayoutBtt = screen.getByLabelText('Display grid', { selector: 'button' })
        expect(gridLayoutBtt).toBeInTheDocument();
        expect(gridLayoutBtt).toHaveStyle('fill:'+ inactiveButton.fill);
        expect(gridLayoutBtt).toHaveStyle('backgroundColor:'+ inactiveButton.backgroundColor);

        fireEvent.click(gridLayoutBtt);
        expect(onDisplayMode).toHaveBeenCalled();
        
        //button styles should reverse
        expect(listLayoutBtt).toHaveStyle('fill:'+ inactiveButton.fill);
        expect(listLayoutBtt).toHaveStyle('backgroundColor:'+ inactiveButton.backgroundColor);
        expect(gridLayoutBtt).toHaveStyle('fill:'+ activeButton.fill);
        expect(gridLayoutBtt).toHaveStyle('backgroundColor:'+ activeButton.backgroundColor);
    });
    
    // this might have something to do with the wrong rendering
    xtest('when button Toggle Screen is clicked, it should change the icon and function to Toggle Screen should be called', async () => {
        render(<HistoryListDefault />);
        expect(screen.getByLabelText('Toggle previous actions', { selector: 'button' })).toBeInTheDocument();
        expect(screen.getByTestId('ExpandIcon')).toBeInTheDocument();
        expect(screen.queryByTestId('CollapsedIcon')).toBeNull();
        
        fireEvent.click(screen.getByLabelText('Toggle previous actions', { selector: 'button' }));
        expect(onToggleHistory).toHaveBeenCalled();
        await new Promise((r) => setTimeout(r, 1000));
        await waitFor(()=> expect(screen.queryByTestId('ExpandIcon')).toBeNull());
        await waitFor(()=> expect(screen.getByTestId('CollapsedIcon')).toBeInTheDocument());
    })
});


// Grid layout
describe('History with grid layout and sort ascending', () => {
	afterEach(cleanup);
	expect.extend(toHaveNoViolations);

    const onToggleHistory = jest.fn();
    const onSortOrder = jest.fn();
    const onDisplayMode = jest.fn();

    const HistoryGridDefault  = wrappedWithTheme( 
        <div>
			<History
				events={[
                    {
                        id: ''+ Math.floor(Math.random() * 10),
                        role: 'ROLE',
                        date: new Date(),
                        type: "comment",
                        icon: "comment",
                        latest: true,
                        name: `Jean François`,
                        isCurrentUser: false,
                        note: 'Long comment Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.',
                        dissenting: true,
                        action: 'HOLD',
                        taskKey:"Default",
                        viewed: new Date(),
                    },
                    {
                        id: ''+ Math.floor(Math.random() * 10),
                        role: 'MR',
                        date: new Date(),
                        type: "comment",
                        icon: "comment",
                        latest: true,
                        name: `Jo Lean`,
                        isCurrentUser: false,
                        note: '',// no comment
                        dissenting: true,
                        action: 'BACK',
                        taskKey:"Default",
                        viewed: new Date(),
                    },
                    {
                        id: ''+ Math.floor(Math.random() * 10),
                        role: 'NA',
                        date: new Date(),
                        type: "comment",
                        icon: "comment",
                        latest: true,
                        name: `John Smith`,
                        isCurrentUser: false,
                        note: 'Short comment',
                        dissenting: true,
                        action: 'CANCELLED',
                        taskKey:"Default",
                        viewed: new Date(),
                    }
                ]}
				accessTime={ Date.now() }
				sortOrderDirection={ 'asc' } // (desc= recent first, asc= older first)
				displayMode={ 'grid' }
				expanded={ false }
				onSortOrder={onSortOrder}
				onDisplayMode={onDisplayMode}
				onToggle={onToggleHistory}
				actionStatusDetails={TaskKeys}
			/>
		</div>
    );

    xtest('has no a11y errors', async () => {
		const { container } = render(<HistoryGridDefault />);
		const results = await axe(container);
		expect(results).toHaveNoViolations();
	});

    test('should render with base elements', () => { 
        const { container } = render(<HistoryGridDefault />);
        expect(screen.getByText('Previous actions', { selector: 'h3' })).toBeInTheDocument();
        expect(container.querySelector(`span[data-epo="epo-badge-${meta.version}"]`)).toBeInTheDocument(); //badge with number of events

        expect(container.querySelector('h4[data-qa="history-label"]')).toBeInTheDocument(); //Event author
        expect(container.querySelector('span[data-qa="history-date"]')).toBeInTheDocument(); //Event date

        //buttons and icons
        expect(screen.getByLabelText('Display list', { selector: 'button' })).toBeInTheDocument();
        expect(container.querySelector('button[aria-label="Display list"] div i.icon-list')).toBeInTheDocument();
        expect(screen.getByLabelText('Display grid', { selector: 'button' })).toBeInTheDocument();
        expect(container.querySelector('button[aria-label="Display grid"] div i.icon-grid_on')).toBeInTheDocument();
        expect(screen.getByLabelText('Sort Ascending', { selector: 'button' })).toBeInTheDocument();
        expect(container.querySelector('button[aria-label="Sort Ascending"] div i.icon-sort')).toBeInTheDocument();
        expect(screen.getByLabelText('Sort Descending', { selector: 'button' })).toBeInTheDocument();
        expect(container.querySelector('button[aria-label="Sort Descending"] div i.icon-sort_down')).toBeInTheDocument();
        expect(screen.getByLabelText('Toggle previous actions', { selector: 'button' })).toBeInTheDocument();
        expect(screen.getByTestId('ExpandIcon')).toBeInTheDocument();
    });

    test('should show an author and date for each event', () => {
        const { container } = render(<HistoryGridDefault />);

        const events = container.querySelectorAll(`section[data-epo="epo-card-${meta.version}"]`); // fetch all events
        //badge must contain the total number of events
        expect(container.querySelector(`span[data-epo="epo-badge-${meta.version}"]`)).toHaveTextContent('' + events.length);
        //number of lines with author names must be the same has the number os events 
        expect(container.querySelectorAll('h4[data-qa="history-label"]').length).toBe(events.length);
        //number of lines with dates must be the same has the number os events 
        expect(container.querySelectorAll('span[data-qa="history-date"]').length).toBe(events.length);
    });
    
    xtest('should render tooltip when on hover authors role', async () => { // TODO: commented for v4
        const { container } = render(<HistoryGridDefault />);

        expect(container.querySelector('h4[data-qa="history-label"]')).toBeInTheDocument(); //Event author
        
        const authorRoles = screen.queryAllByText('ROLE')
        expect(authorRoles[0]).toBeInTheDocument();

        fireEvent.focus(authorRoles[0]);

        expect(screen.getByText('ROLE: Jean François')).toBeInTheDocument()
        expect(container.querySelector('div[data-epo="epo-popover-30x"]')).toBeInTheDocument()
    })

    xtest('should have overflow control styles on comments and not on event author element', () => {
        const { container } = render(<HistoryGridDefault />);
        //found at packages\lib-epods-react-components\src\Components\History\Components\HistoryItemWrapper.tsx
        expect(container.querySelector('h4[data-qa="history-label"]')).not.toHaveStyle('overflow: hidden');
        expect(container.querySelector('h4[data-qa="history-label"]')).not.toHaveStyle('text-overflow: ellipsis');
        expect(container.querySelector('[tabindex="0"] span')).toHaveStyle('overflow: hidden'); //should be hidden?
        expect(container.querySelector('[tabindex="0"] span')).toHaveStyle('text-overflow: ellipsis'); //should be ellipsis?
    })

    xtest('long comment overflow should have hidden style and "Show more" button should be visible', () => {
        const { container } = render(<HistoryGridDefault />);

        console.log(document.getElementsByTagName('body')[0].innerHTML) //prints everything
        const events = document.getElementsByTagName('section')
        for (let event = 0; event < events.length; event++) {
            console.log(events[event].innerHTML)
        }
        const longComment = container.querySelector('div[mode="grid"] > section:first-child > div > div:nth-child3) > div > span')
        expect(longComment).toBeInTheDocument();
        // expect(longComment).toHaveStyle('white-space: nowrap');
        // expect(longComment).toHaveStyle('text-overflow: ellipsis');
        // expect(longComment).toHaveStyle('overflow-x: hidden');
        
        // expect(screen.getByText('Show more')).toBeInTheDocument();
        // expect(screen.getByText('Show more', { selector: 'button' })).toBeInTheDocument();
        // expect(screen.getByRole('button', { name: /Show more/i })).toBeInTheDocument();
        // expect(screen.getByLabelText('Show more', { selector: 'button' })).toBeInTheDocument();
        // expect(container.querySelector('[data-qa="show-more"]')).toBeInTheDocument();        
        // expect(container.querySelector(`section[data-epo="epo-card-${meta.version}"] div div div button[data-qa="show-more"]`)).toBeInTheDocument();
    })

    xtest('when Show More button is clicked, should change overflow style on comment and change button to Show less', () => {
        const { container } = render(<HistoryGridDefault />);
        fireEvent.click(screen.getByLabelText('Show more', { selector: 'button' }))
        const longComment = container.querySelector('div[mode="grid"] > section:first-child > div > div:nth-child3) > div > span')
        expect(longComment).toBeInTheDocument();
        // expect(longComment).toHaveStyle('text-overflow: initial');
        // expect(longComment).toHaveStyle('overflow-x: initial');
        // expect(screen.getByText('Show less')).toBeInTheDocument();
    })
    
    test('should show message when there are no comments on events', () => {
        render(<HistoryGridDefault />);
        expect(screen.queryAllByText('- No Comments -')[0]).toBeInTheDocument();
    })

    //from packages\lib-epods-react-components\src\Components\Button\styles.tsx line 354 buttonThemeToggle
    const activeButton = {
        backgroundColor: 'var(--epods--color-bg-toggle-active)',
        fill: 'var(--epods--color-text-button-toggle-active)',
        color: 'var(--epods--color-text-button-toggle-active)', // none of these are being rendered
    }
    
    const inactiveButton = {
        backgroundColor: 'var(--epods--color-bg-toggle)',
        fill: 'var(--epods--color-text-button-toggle)',
        color: 'var(--epods--color-text-button-toggle)',
    }

    test('when button Sort Ascending is clicked, it should change to active state and function to change sort order should be called', () => {
        const { container } = render(<HistoryGridDefault />);
        expect(container.querySelector('h4[data-qa="history-label"]')).toBeInTheDocument(); //Comment/action author
        expect(container.querySelector('span[data-qa="history-date"]')).toBeInTheDocument(); //Comment/action date
        
        //sort ascending button should be active and have according styles
        const sortAscButton = screen.getByLabelText('Sort Ascending', { selector: 'button' });
        expect(sortAscButton).toBeInTheDocument();
        expect(sortAscButton).toHaveStyle('fill:'+ inactiveButton.fill);
        expect(sortAscButton).toHaveStyle('backgroundColor:'+ inactiveButton.backgroundColor);

        //sort descending button should be inactive and have according styles
        const sortDescButton = screen.getByLabelText('Sort Descending', { selector: 'button' });
        expect(sortDescButton).toBeInTheDocument();
        expect(sortDescButton).toHaveStyle('fill:'+ activeButton.fill);
        expect(sortDescButton).toHaveStyle('backgroundColor:'+ activeButton.backgroundColor);
        
        fireEvent.click(sortAscButton);
        expect(onSortOrder).toHaveBeenCalled();
        
        //button styles should reverse
        expect(sortAscButton).toHaveStyle('fill:'+ activeButton.fill);
        expect(sortAscButton).toHaveStyle('backgroundColor:'+ activeButton.backgroundColor);
        expect(sortDescButton).toHaveStyle('fill:'+ inactiveButton.fill);
        expect(sortDescButton).toHaveStyle('backgroundColor:'+ inactiveButton.backgroundColor);
    });
    
    test('when button Display List is clicked, it should change to active state and function to change layout should be called', () => {
        const { container } = render(<HistoryGridDefault />);
        expect(container.querySelector('h4[data-qa="history-label"]')).toBeInTheDocument(); //Comment/action author
        expect(container.querySelector('span[data-qa="history-date"]')).toBeInTheDocument(); //Comment/action date

        const listLayoutBtt = screen.getByLabelText('Display list', { selector: 'button' })
        expect(listLayoutBtt).toBeInTheDocument();
        expect(listLayoutBtt).toHaveStyle('fill:'+ inactiveButton.fill);
        expect(listLayoutBtt).toHaveStyle('backgroundColor:'+ inactiveButton.backgroundColor);

        const gridLayoutBtt = screen.getByLabelText('Display grid', { selector: 'button' })
        expect(gridLayoutBtt).toBeInTheDocument();
        expect(gridLayoutBtt).toHaveStyle('fill:'+ activeButton.fill);
        expect(gridLayoutBtt).toHaveStyle('backgroundColor:'+ activeButton.backgroundColor);

        fireEvent.click(listLayoutBtt);
        expect(onDisplayMode).toHaveBeenCalled();
        
        //button styles should reverse
        expect(listLayoutBtt).toHaveStyle('fill:'+ activeButton.fill);
        expect(listLayoutBtt).toHaveStyle('backgroundColor:'+ activeButton.backgroundColor);
        expect(gridLayoutBtt).toHaveStyle('fill:'+ inactiveButton.fill);
        expect(gridLayoutBtt).toHaveStyle('backgroundColor:'+ inactiveButton.backgroundColor);
    });
    
    // this might have something to do with the wrong rendering
    xtest('when button Toggle Screen is clicked, it should change the icon and function onToggleHistory should be called', async () => {
        render(<HistoryGridDefault />);
        expect(screen.getByLabelText('Toggle previous actions', { selector: 'button' })).toBeInTheDocument();
        expect(screen.getByTestId('ExpandIcon')).toBeInTheDocument();
        expect(screen.queryByTestId('CollapsedIcon')).toBeNull();
        
        fireEvent.click(screen.getByLabelText('Toggle previous actions', { selector: 'button' }));

        expect(onToggleHistory).toHaveBeenCalled();
        await new Promise((r) => setTimeout(r, 1000));
        await waitFor(()=> expect(screen.findByTestId('ExpandIcon')).toBeNull());
        await waitFor(()=> expect(screen.findByTestId('CollapsedIcon')).toBeInTheDocument());
    })
});