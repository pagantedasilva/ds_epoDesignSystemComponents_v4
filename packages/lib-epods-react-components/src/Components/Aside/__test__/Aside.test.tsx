import { render, cleanup, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { axe, toHaveNoViolations } from 'jest-axe';
import React from 'react';
import { useStyletron } from 'styletron-react';
import { Sidebar } from '..';
import { wrappedWithTheme } from '../../../Utilities/test/test-utils';
import { Button } from '../../Button';
import { Example } from '../../Data-table/storybook/DataTable.columns.resizedetector.drupal.stories';
import { Header } from '../../Header-next';

describe('Aside component', () => {
    
    const AsideComponent = (props:any) => {
        const [css] = useStyletron();
        const defaultIsCollapsed = true; //NEED THIS AS A PROP
        const [isCollapsed, setIsCollapsed] = React.useState(defaultIsCollapsed);
        return (<div>
            <p>testing</p>
            <div>
                    <Button theme={"toggle"}
                    isSelected={!isCollapsed}
                    onClick={() => { setIsCollapsed(!isCollapsed) }}>
                    Show TOC
                </Button>
            </div>
            <div className={css({ backgroundColor: 'var(--epods--color-bg-canvas)', height: '600px', display: 'flex', overflow: 'hidden' })}>
                <div className={css({
                        backgroundColor: 'var(--epods--color-bg)',
                        height: '100%',
                    })}
                >
                    <Sidebar data-testId="aside-test"
                        //props
                        defaultIsCollapsed={isCollapsed}
                        onChange={({ isCollapsed }: any) => setIsCollapsed(isCollapsed)}
                    >
                        <Example />
                    </Sidebar>
                </div>
                <div className={css({ display: 'flex', flex: '1' }) + ' border border-light border-left-0 '}>
                    <div className={`p-m m-m bg border border-light rounded`}>
                        <p>
                            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore
                            et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut
                            aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse
                            cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in
                            culpa qui officia deserunt mollit anim id est laborum.
                        </p>
                    </div>
                </div>
            </div>
            </div>
        )};

	afterEach(cleanup);
	expect.extend(toHaveNoViolations);
    

    xtest('has no a11y errors', async () => { // fails without wrappedWithTheme 
	//	const { container } = render(wrappedWithTheme((props: any) => <AsideComponent />));
	//	const results = await axe(container);
	//	expect(results).toHaveNoViolations();
	});

    xtest('is rendered default collapsed', () => {
        const {getByText} = render(<AsideComponent/>);
        expect(getByText('testing')).toBeInTheDocument();
        expect(getByText('Show TOC')).toBeInTheDocument();
        expect(getByText('Lorem ipsum')).toBeInTheDocument();
    });
    
    // test show toc    
    xtest('should expand Aside when button clicked', () => { 
        render(<AsideComponent />);
        const toggleBtn: HTMLElement = screen.getByText('Show TOC', { selector: "button[theme='toggle' data-active='false']" });
		expect(toggleBtn).toBeDefined();
        expect(screen.getByText('Show TOC', { selector: "button[theme='toggle' data-active='false']" })).toBeInTheDocument();
		userEvent.click(toggleBtn);
        expect(screen.getByText('Show TOC', { selector: "button[theme='toggle' data-active='true']" })).toBeInTheDocument();
        expect(screen.getByText('Pin')).toBeInTheDocument();
        expect(screen.getByText('Pin')).toBeInTheDocument();
    });
    
    //test rendered default expanded

    // test close btt

    // test pin btt, when is pinned its no longer an overlay

    // test SM, etc 3+ tests

});