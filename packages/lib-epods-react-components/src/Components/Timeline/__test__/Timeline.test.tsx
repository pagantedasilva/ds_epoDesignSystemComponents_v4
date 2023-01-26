import React from 'react';
import { render, screen, cleanup, fireEvent, waitFor } from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';
import { wrappedWithTheme } from '../../../Utilities/test/test-utils';
import { Timeline } from '../index';
import * as orderEvents from '../MockData/timelineData.json';
import { Check } from '../../../Icons/Check';
import { Close } from '../../../Icons/Close';
import { ArrowForward } from '../../../Icons/ArrowForward';
import { RoleIndicator } from '../../Role-indicator';

describe('Timeline with no events', () => {
	afterEach(cleanup);
	expect.extend(toHaveNoViolations);

    const onToggleTimeline = jest.fn();
    const onSortOrder = jest.fn();
    const onDisplayMode = jest.fn();

    const TimelineNoEvent  = wrappedWithTheme( 
        <div>
			<Timeline
				events={[]}
				accessTime={ Date.now() }
				sortOrderDirection={ 'asc' } // or desc
				displayMode={ 'list' } // or grid
				expanded={ false }
				onSortOrder={onSortOrder}
				onDisplayMode={onDisplayMode}
				onToggle={onToggleTimeline}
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
        const { container } = render(<TimelineNoEvent />);
        expect(screen.getByText('Comments and timeline', { selector: 'h3' })).toBeInTheDocument();
        const events = container.querySelectorAll('div[tabindex="0"]');
        expect(container.querySelector('span[data-epo="epo-badge-30x"]')).toHaveTextContent('' + events.length); //badge must contain the number of events
        expect(screen.getByLabelText('Display list', { selector: 'button' })).toBeInTheDocument(); //#bui1__anchor
        expect(screen.getByLabelText('Display grid', { selector: 'button' })).toBeInTheDocument(); //#bui2__anchor
        expect(screen.getByLabelText('Sort Ascending', { selector: 'button' })).toBeInTheDocument(); //#bui3__anchor
        expect(screen.getByLabelText('Sort Descending', { selector: 'button' })).toBeInTheDocument(); //#bui4__anchor
        expect(screen.getByLabelText('Toggle previous actions', { selector: 'button' })).toBeInTheDocument(); //#bui5__anchor
        expect(container.querySelector('h4[data-qa="timeline-label"]')).not.toBeInTheDocument(); //Comment/action author
        expect(container.querySelector('span[data-qa="timeline-date"]')).not.toBeInTheDocument(); //Comment/action date
    });
});

// List layout
describe('Timeline with list layout and sort descending', () => {
	afterEach(cleanup);
	expect.extend(toHaveNoViolations);

    const onToggleTimeline = jest.fn( () => console.log('onToggleTimeline'));
    const onSortOrder = jest.fn();
    const onDisplayMode = jest.fn();

    const TimelineListDefault  = wrappedWithTheme( 
        <div>
			<Timeline
				events={
                    orderEvents.entries.map(
                    ({ id, author, comment, type, dissenting, action, taskKey, actionData }) => ({
                        id,
                        role: 'ROLE',
                        date: new Date(),
                        type,
                        icon: type,
                        latest: true,
                        name: `${author?.firstName || ''} ${author?.lastName || ''}`,
                        isCurrentUser: false,
                        note: comment,
                        dissenting,
                        action: action === 'TRANSFER' && actionData && !actionData.leadClass ? 'TRANSFER_MANAGER' : action,
                        taskKey,
                        viewed: new Date(),
                        actionData
                    }),
                )}
				accessTime={ Date.now() }
				sortOrderDirection={ 'desc' } // or asc (desc= recent first, asc= older first)
				displayMode={ 'list' } // or grid
				expanded={ false }
				onSortOrder={onSortOrder}
				onDisplayMode={onDisplayMode}
				onToggle={onToggleTimeline}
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

    xtest('has no a11y errors', async () => {
		const { container } = render(<TimelineListDefault />);
		const results = await axe(container);
		expect(results).toHaveNoViolations();
	});

    test('should render with base elements', () => { 
        const { container } = render(<TimelineListDefault />);
        expect(screen.getByText('Comments and timeline', { selector: 'h3' })).toBeInTheDocument();
        expect(container.querySelector('span[data-epo="epo-badge-30x"]')).toBeInTheDocument(); //badge with number of events

        expect(container.querySelector('h4[data-qa="timeline-label"]')).toBeInTheDocument(); //Event author
        expect(container.querySelector('span[data-qa="timeline-date"]')).toBeInTheDocument(); //Event date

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
        const { container } = render(<TimelineListDefault />);

        const events = container.querySelectorAll('div[tabindex="0"]'); // fetch all events
        //badge must contain the total number of events
        expect(container.querySelector('span[data-epo="epo-badge-30x"]')).toHaveTextContent('' + events.length);
        //number of lines with author names must be the same has the number os events 
        expect(container.querySelectorAll('h4[data-qa="timeline-label"]').length).toBe(events.length);
        //number of lines with dates must be the same has the number os events 
        expect(container.querySelectorAll('span[data-qa="timeline-date"]').length).toBe(events.length);
    });
    
    test('should render tooltip when on hover authors role', async () => {
        const { container } = render(<TimelineListDefault />);

        expect(container.querySelector('h4[data-qa="timeline-label"]')).toBeInTheDocument(); //Event author
        
        const authorRoles = screen.queryAllByText('ROLE')
        expect(authorRoles[0]).toBeInTheDocument();

        fireEvent.focus(authorRoles[0]);

        expect(screen.getByText('ROLE: Jean-François Bourhis')).toBeInTheDocument()
        expect(container.querySelector('div[data-epo="epo-layertooltip-inner"]')).toBeInTheDocument()
    })

    test('should have overflow control styles on event author element and not on comments', () => {
        const { container } = render(<TimelineListDefault />);
        //found at packages\lib-epods-react-components\src\Components\Timeline\Components\TimelineItemWrapper.tsx
        expect(container.querySelector('h4[data-qa="timeline-label"]')).toHaveStyle('overflow: hidden');
        expect(container.querySelector('h4[data-qa="timeline-label"]')).toHaveStyle('text-overflow: ellipsis');
        expect(container.querySelector('div[tabindex="0"] span')).not.toHaveStyle('overflow: hidden');
        expect(container.querySelector('div[tabindex="0"] span')).not.toHaveStyle('text-overflow: ellipsis');
    })

    test('should not have controls to expand/collapse comments on events', () => {
        render(<TimelineListDefault />);
        expect(screen.queryByLabelText('Show more', { selector: 'button' })).toBeNull();
        expect(screen.queryByLabelText('Show less', { selector: 'button' })).toBeNull();
    })
    
    test('should not show message when there are no comments on events', () => {
        render(<TimelineListDefault />);
        expect(screen.queryByText('- No Comments -')).toBeNull();
    })

    //from packages\lib-epods-react-components\src\Components\Button\styles.tsx line 354 buttonThemeToggle
    const activeButton = {
        backgroundColor: 'var(--epods--color-bg-toggle-active)',
        fill: 'var(--epods--color-text-button-toggle-active)',
        color: 'var(--epods--color-text-button-toggle-active)', // none of these are being rendered
    }
    
    const inactiveButton = {
        backgroundColor: 'var(--epods--color-bg-tertiary)',
        fill: 'var(--epods--color-text-button-tertiary)',
        color: 'var(--epods--color-text-button-tertiary)',
    }

    test('when button Sort Descending is clicked, it should change to active state and function to change sort order should be called', () => {
        const { container } = render(<TimelineListDefault />);
        expect(container.querySelector('h4[data-qa="timeline-label"]')).toBeInTheDocument(); //Comment/action author
        expect(container.querySelector('span[data-qa="timeline-date"]')).toBeInTheDocument(); //Comment/action date
        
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
        const { container } = render(<TimelineListDefault />);
        expect(container.querySelector('h4[data-qa="timeline-label"]')).toBeInTheDocument(); //Comment/action author
        expect(container.querySelector('span[data-qa="timeline-date"]')).toBeInTheDocument(); //Comment/action date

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
    
    xtest('when button Toggle Screen is clicked, it should change the icon and function to Toggle Screen should be called', async () => {
        render(<TimelineListDefault />);
        expect(screen.getByLabelText('Toggle previous actions', { selector: 'button' })).toBeInTheDocument();
        expect(screen.getByTestId('ExpandIcon')).toBeInTheDocument();
        expect(screen.queryByTestId('CollapsedIcon')).toBeNull();
        
        fireEvent.click(screen.getByLabelText('Toggle previous actions', { selector: 'button' }));
        expect(onToggleTimeline).toHaveBeenCalled();
        await new Promise((r) => setTimeout(r, 1000));
        await waitFor(()=> expect(screen.queryByTestId('ExpandIcon')).toBeNull());
        await waitFor(()=> expect(screen.getByTestId('CollapsedIcon')).toBeInTheDocument());
    })
});


// Grid layout
describe('Timeline with grid layout and sort ascending', () => {
	afterEach(cleanup);
	expect.extend(toHaveNoViolations);

    const onToggleTimeline = jest.fn();
    const onSortOrder = jest.fn();
    const onDisplayMode = jest.fn();

    const TimelineGridDefault  = wrappedWithTheme( 
        <div>
			<Timeline
				events={
                    orderEvents.entries.map(
                    ({ id, author, comment, type, dissenting, action, taskKey, actionData }) => ({
                        id,
                        role: 'ROLE',
                        date: new Date(),
                        type,
                        icon: type,
                        latest: true,
                        name: `${author?.firstName || ''} ${author?.lastName || ''}`,
                        isCurrentUser: false,
                        note: comment,
                        dissenting,
                        action: action === 'TRANSFER' && actionData && !actionData.leadClass ? 'TRANSFER_MANAGER' : action,
                        taskKey,
                        viewed: new Date(),
                        actionData
                    }),
                )}
				accessTime={ Date.now() }
				sortOrderDirection={ 'asc' } // or asc (desc= recent first, asc= older first)
				displayMode={ 'grid' } // or grid
				expanded={ false }
				onSortOrder={onSortOrder}
				onDisplayMode={onDisplayMode}
				onToggle={onToggleTimeline}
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

    xtest('has no a11y errors', async () => {
		const { container } = render(<TimelineGridDefault />);
		const results = await axe(container);
		expect(results).toHaveNoViolations();
	});

    test('should render with base elements', () => { 
        const { container } = render(<TimelineGridDefault />);
        expect(screen.getByText('Comments and timeline', { selector: 'h3' })).toBeInTheDocument();
        expect(container.querySelector('span[data-epo="epo-badge-30x"]')).toBeInTheDocument(); //badge with number of events

        expect(container.querySelector('h4[data-qa="timeline-label"]')).toBeInTheDocument(); //Event author
        expect(container.querySelector('span[data-qa="timeline-date"]')).toBeInTheDocument(); //Event date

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
        const { container } = render(<TimelineGridDefault />);

        const events = container.querySelectorAll('section[data-epo="epo-card-30x"]'); // fetch all events
        //badge must contain the total number of events
        expect(container.querySelector('span[data-epo="epo-badge-30x"]')).toHaveTextContent('' + events.length);
        //number of lines with author names must be the same has the number os events 
        expect(container.querySelectorAll('h4[data-qa="timeline-label"]').length).toBe(events.length);
        //number of lines with dates must be the same has the number os events 
        expect(container.querySelectorAll('span[data-qa="timeline-date"]').length).toBe(events.length);
    });
    
    test('should render tooltip when on hover authors role', async () => {
        const { container } = render(<TimelineGridDefault />);

        expect(container.querySelector('h4[data-qa="timeline-label"]')).toBeInTheDocument(); //Event author
        
        const authorRoles = screen.queryAllByText('ROLE')
        expect(authorRoles[0]).toBeInTheDocument();

        fireEvent.focus(authorRoles[0]);

        expect(screen.getByText('ROLE: Jean-François Bourhis')).toBeInTheDocument()
        expect(container.querySelector('div[data-epo="epo-layertooltip-inner"]')).toBeInTheDocument()
    })

    xtest('should have overflow control styles on comments and not on event author element', () => {
        const { container } = render(<TimelineGridDefault />);
        //found at packages\lib-epods-react-components\src\Components\Timeline\Components\TimelineItemWrapper.tsx
        expect(container.querySelector('h4[data-qa="timeline-label"]')).not.toHaveStyle('overflow: hidden');
        expect(container.querySelector('h4[data-qa="timeline-label"]')).not.toHaveStyle('text-overflow: ellipsis');
        expect(container.querySelector('[tabindex="0"] span')).toHaveStyle('overflow: initial'); //should be hidden?
        expect(container.querySelector('[tabindex="0"] span')).toHaveStyle('text-overflow: initial'); //should be ellipsis?
    })

    xtest('should have controls to expand/collapse comments on events', () => {
        const { container } = render(<TimelineGridDefault />);
        // expect(container.querySelector('section[data-epo="epo-card-30x"] div div div button[data-qa="show-more"]')).toBeInTheDocument();
        // expect(screen.getByRole('button', { name: /Show more/i })).toBeInTheDocument();
        // expect(screen.getByLabelText('Show more', { selector: 'button' })).toBeInTheDocument();
        // expect(screen.getByText('Show more', { selector: 'button' })).toBeInTheDocument();
        console.log(document.getElementsByTagName('body')[0].innerHTML)
        expect(container.querySelector('button[data-qa="show-less"]')).toBeInTheDocument();
    })
    
    test('should show message when there are no comments on events', () => {
        render(<TimelineGridDefault />);
        expect(screen.queryAllByText('- No Comments -')[0]).toBeInTheDocument();
    })

    //from packages\lib-epods-react-components\src\Components\Button\styles.tsx line 354 buttonThemeToggle
    const activeButton = {
        backgroundColor: 'var(--epods--color-bg-toggle-active)',
        fill: 'var(--epods--color-text-button-toggle-active)',
        color: 'var(--epods--color-text-button-toggle-active)', // none of these are being rendered
    }
    
    const inactiveButton = {
        backgroundColor: 'var(--epods--color-bg-tertiary)',
        fill: 'var(--epods--color-text-button-tertiary)',
        color: 'var(--epods--color-text-button-tertiary)',
    }

    test('when button Sort Ascending is clicked, it should change to active state and function to change sort order should be called', () => {
        const { container } = render(<TimelineGridDefault />);
        expect(container.querySelector('h4[data-qa="timeline-label"]')).toBeInTheDocument(); //Comment/action author
        expect(container.querySelector('span[data-qa="timeline-date"]')).toBeInTheDocument(); //Comment/action date
        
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
        const { container } = render(<TimelineGridDefault />);
        expect(container.querySelector('h4[data-qa="timeline-label"]')).toBeInTheDocument(); //Comment/action author
        expect(container.querySelector('span[data-qa="timeline-date"]')).toBeInTheDocument(); //Comment/action date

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
    
    xtest('when button Toggle Screen is clicked, it should change the icon and function to Toggle Screen should be called', async () => {
        render(<TimelineGridDefault />);
        expect(screen.getByLabelText('Toggle previous actions', { selector: 'button' })).toBeInTheDocument();
        expect(screen.getByTestId('ExpandIcon')).toBeInTheDocument();
        expect(screen.queryByTestId('CollapsedIcon')).toBeNull();
        
        fireEvent.click(screen.getByLabelText('Toggle previous actions', { selector: 'button' }));
        expect(onToggleTimeline).toHaveBeenCalled();
        await new Promise((r) => setTimeout(r, 1000));
        await waitFor(()=> expect(screen.findByTestId('ExpandIcon')).toBeNull());
        await waitFor(()=> expect(screen.findByTestId('CollapsedIcon')).toBeInTheDocument());
    })
});