import { spawn } from 'child_process';
import React from 'react';
import { Badge } from '../../Components/Badge';
import { Toggle } from '../../Components/Toggle';
import { Grid, CardBasicExample, DisplayIndicator } from './utils';
import { Sidebar, SidebarItem, SidebarGroup, SidebarGroupProps, SideBarProps } from '../../Components/Sidebar';

export default {
  title: 'CssFramework/Layout/Examples/Grid Alignments 2',
  parameters: {
    docs: {
      page: () => (
        <div className="">
          <style>
            {`
						#docs-root .sbdocs.sbdocs-wrapper {
							padding: 0 !important;
						}
						#docs-root .sbdocs.sbdocs-content {
							max-width: none !important;
						}
                        .bd-example-border-utils [class^="border"] {
                            display: inline-block;
                            width: 50px;
                            height: 50px;
                            margin: 2px;
                            background-color: #f5f5f5;
                        }
                        `}
          </style>
          <GridAlignments2 />
        </div>
      ),
    },
  },
};

export const GridAlignments2 = () => {
  const [width, setWidth] = React.useState<any>(0);
  const [selected, setSelected] = React.useState<any>(true);
  const [selected2, setSelected2] = React.useState<any>(false);
  const [selected3, setSelected3] = React.useState<any>(false);

  return (
    <DisplayIndicator onChange={(_w) => setWidth(_w)}>
      <style>
        {`
			.bg-body.text-primary.position-relative {
				padding: 0 !important;
				margin-right: 0 !important;
			}
			#epods-openinnew-indicator, #epods-version-indicator, #epods-theme-switcher-indicator {
				display: none;
			}
			.container-region-active {
				background: var(--epods--color-signal-warning-bg);
			}
			.row-region-active {
				background: var(--epods--color-signal-info-bg);
			}
			.col-region-active {
				background: var(--epods--color-signal-error-bg);
			}
			`}
      </style>
      <main
        role="main"
        data-themeswitcher="theme-switcher-control"
        className="vh-100 w-100 m-0 p-0 overflow-hidden bg-body text-primary"
      >
        <div className={'h-100 container-fluid position-relative '}>
          <Grid />
          <div className={'row position-relative '}>
            <div className={'col-xs-12 text-center '}>
              <div className="h-100">
                <h1>Title of the section</h1>
                <p className="text-bold">This is the subtitle of the section with a lot of info and a link to it</p>
              </div>
            </div>
          </div>
          <div className={'row position-relative '}>
            <div className={'col-xs-12 text-center '}>
              <div className="bg border-bottom p-m mb-m d-flex justify-content-between">
                <Toggle
                  labelPlacement="right"
                  checked={selected}
                  onChange={() => {
                    setSelected((_selected) => {
                      return !_selected;
                    });
                  }}
                >
                  Toggle left Card
                </Toggle>
                <Toggle
                  labelPlacement="left"
                  checked={selected2}
                  onChange={() => {
                    setSelected2((_selected) => {
                      return !_selected;
                    });
                  }}
                >
                  Toggle right Card
                </Toggle>
              </div>
            </div>
          </div>
          <div className={'row position-relative align-items-strech mb-l '}>
            {selected && (
              <div className={'col-xs-6  mb-m col-md-3 order-1'}>
                <CardBasicExample className="w-100 h-100" title="01: col-xs-3" />
              </div>
            )}
            <div className={'col order-3 order-md-2  mb-m'}>
              <CardBasicExample className="w-100 h-100" title="02: col" />
            </div>
            {selected2 && (
              <div className={'col-xs-6  mb-m col-md-3 order-2 order-md-3'}>
                <CardBasicExample className="w-100 h-100" title="03: col-xs-3" />
              </div>
            )}
          </div>
          <div className={'row position-relative mt-xl'}>
            <div className={'col-xs-12 text-center '}>
              <div className="bg border-bottom p-m mb-m d-flex justify-content-end">
                <Toggle
                  labelPlacement="left"
                  checked={selected3}
                  onChange={() => {
                    setSelected3((_selected) => {
                      return !_selected;
                    });
                  }}
                >
                  Toggle right Card
                </Toggle>
              </div>
            </div>
          </div>
          <div className={'row position-relative align-items-start mb-l '}>
            <div className={' col flex-grow-0'} style={{ zIndex: 999 }}>
              <div className="h-100">
                <Sidebar asOverlay={width < 600} className="  " widthExpanded={'300px'} defaultIsCollapsed={true}>
                  <SidebarGroup aria-label="Primary" className={`border-bottom border-light`}>
                    <SidebarItem icon="mode_edit" href="javascript:void(0)">
                      Menu item
                    </SidebarItem>
                    <SidebarItem icon="mode_edit" href="javascript:void(0)" isactive="true">
                      Medium menu item
                    </SidebarItem>
                    <SidebarItem icon="mode_edit" href="javascript:void(0)">
                      This is a long menu item
                    </SidebarItem>
                    <SidebarItem icon="mode_edit" href="javascript:void(0)">
                      This is a very very long menu item, This is a very very long menu item
                    </SidebarItem>
                  </SidebarGroup>
                </Sidebar>
              </div>
            </div>
            <div className={'col'} style={{ zIndex: 888 }}>
              <CardBasicExample className="w-100 h-100" title="02: col" />
            </div>
            {selected3 && (
              <div className={'col-xs-12 col-md-3'}>
                <div className="h-100">
                  <CardBasicExample className="w-100 " title="01: col-xs-3" />
                </div>
              </div>
            )}
          </div>
        </div>
      </main>
    </DisplayIndicator>
  );
};
