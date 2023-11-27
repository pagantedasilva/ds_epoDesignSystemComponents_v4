
import React from 'react';
import { DecoratorProvider, useDecorator } from './decoratorContext'
import { DrupalImg, FigmaImg, GitHubImg, OpenSourceImg, StorybookImg } from './Images/logos';
import { SelectAll } from '../../Icons/SelectAll';
import { Sidebar, SidebarItem, SidebarGroup, SidebarGroupProps, SideBarProps } from '../../Components/Sidebar';
import { breakpoint1 } from './_helpers';


export const SidebarMenu = ({ examplesJson, infoDescription, size, ...args }: any) => {
    const [isCollapsed, setIsCollapsed] = React.useState(true);
    const { dispatch } = useDecorator();
    const { state } = useDecorator()
    return (
        <Sidebar
            {...args}
            size="compact"
            widthExpanded={'200px'}
            defaultIsCollapsed={(size < breakpoint1)}
            onChange={({ isCollapsed }: any) => setIsCollapsed(isCollapsed)}
            asOverlay={(size < breakpoint1)}
            collapseButtonPlacement="top"
            hideCollapseButton
            bottomGroup={
                <SidebarGroup aria-label="Primary" className={`${args.collapseButtonPlacement == "top" && "border-top"} border-bottom border-light`}>
                    <SidebarItem icon={<DrupalImg style={{ height: '24px' }} />} href={infoDescription.drupal}>
                        EPO Design system
                    </SidebarItem>
                    <SidebarItem icon={<FigmaImg style={{ height: '22px' }} />} href={infoDescription.figma}/*  isactive="true" */>
                        Figma definition
                    </SidebarItem>
                    <SidebarItem icon={<StorybookImg style={{ height: '24px' }} />} href={infoDescription.storybook}>
                        Storybook page
                    </SidebarItem>
                    <SidebarItem icon={<GitHubImg style={{ height: '22px' }} />} href={infoDescription.repository}>
                        Code repository
                    </SidebarItem>
                    {infoDescription.original && <SidebarItem icon={<OpenSourceImg style={{ height: '24px' }} />} href={infoDescription.original}>
                        {infoDescription.based} documentation
                    </SidebarItem>}
                </SidebarGroup>
            }
        >
            <SidebarGroup aria-label="Primary" className={`${"border-top"} border-bottom border-light`}>
                <SidebarItem icon={<SelectAll />} as="button" onClick={() => dispatch({ type: "all" })} isactive={state.section == 'all' ? 'true' : 'false'}>
                    All examples
                </SidebarItem>
                {examplesJson && examplesJson.map((examplesProps: any, i: number) => {
                    return (<SidebarItem key={i} icon={<examplesProps.icon size="medium" color="var(--epods--color-text-primary)" />} as="button"
                        isactive={state.section == examplesProps.group ? 'true' : 'false'}
                        onClick={() => dispatch({ type: examplesProps.group })}>
                        {examplesProps.group}
                    </SidebarItem>)
                })}
            </SidebarGroup>
            {/* <div className={`p-m ${isCollapsed ? 'd-none' : ''}`}>
                <Label>Filters:</Label>
                <Checkbox className="ml-s mb-s" size="mini">Basic</Checkbox>
                <Checkbox className="ml-s mb-s" size="mini">Full Code</Checkbox>
                <Checkbox className="ml-s mb-s" size="mini">Pattern</Checkbox>
            </div> */}

        </Sidebar>
    );
};