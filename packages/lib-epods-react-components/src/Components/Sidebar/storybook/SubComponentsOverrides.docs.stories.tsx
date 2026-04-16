import React from 'react';
import { Sidebar, SidebarGroup, SidebarItem, SidebarSplitItem } from '..';

export default {
  title: 'Navigation/Sidebar/Patterns/SplitOption/SubComponentsOverrides',
  component: Sidebar,
};

export const SubComponentsOverrides = () => (
  <div className="bg-canvas d-flex overflow-hidden" style={{ height: '400px' }}>
    <div className="bg h-100">
      <Sidebar defaultIsCollapsed widthExpanded="320px" autoFocusExpandButton={true}>
        <SidebarGroup aria-label="Primary" className="border-bottom border-light">
          <SidebarSplitItem
            icon="mode_edit"
            triggerType="click"
            hasSubitems
            subItems={() => (
              <div style={{ width: '250px' }}>
                <SidebarGroup aria-label="Sub-items">
                  {['Sub item 1', 'Sub item 2', 'Sub item 3'].map((text) => (
                    <SidebarItem key={text} hasTooltip={false} isCollapsible={false} href="javascript:void(0)">
                      {text}
                    </SidebarItem>
                  ))}
                </SidebarGroup>
              </div>
            )}
            subComponentsOverrides={{
              buttonWidthOverrides: { leftButtonWidth: '50px', rightButtonWidth: '40px' },
              splitButtonOverrides: {
                BaseButton: {
                  style: {
                    backgroundColor: 'var(--epods--color-blue-600)',
                    color: 'var(--epods--color-text-inverted)',
                    padding: '0',
                  },
                },
              },
            }}
          >
            Item (overrides)
          </SidebarSplitItem>
        </SidebarGroup>
      </Sidebar>
    </div>
    <div className="d-flex flex-grow-1 border border-light border-left-0">
      <div className="p-m m-m bg border border-light rounded">
        <p>Pane to the right of the sidebar.</p>
      </div>
    </div>
  </div>
);
