import { spawn } from 'child_process';
import React from 'react';
import { Badge } from '../../Components/Badge';
import { Toggle } from '../../Components/Toggle';
import { Grid, CardBasicExample, DisplayIndicator } from './utils';

export default {
  title: 'CssFramework/Layout/Examples/Grid Alignments',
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
          <GridAlignments />
        </div>
      ),
    },
  },
};

export const GridAlignments = () => {
  const [selected, setSelected] = React.useState<any>(false);
  const containerClass = selected ? 'container-region-active border' : '';
  const rowClass = selected ? 'row-region-active border' : '';
  const colClass = selected ? 'col-region-active border' : '';

  return (
    <DisplayIndicator>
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
        <div className={'h-100 container-fluid position-relative ' + containerClass}>
          {!selected && <Grid />}
          {selected && (
            <div className={'row position-relative '}>
              <div className={'col-xs-12 '}>
                <Badge>Container</Badge>
              </div>
            </div>
          )}
          <div className={'row position-relative ' + rowClass}>
            {selected && (
              <div className={'col-xs-12 pb-s '}>
                <Badge>Row</Badge>
              </div>
            )}
            <div className={'col-xs-12 text-center ' + colClass}>
              <div className="h-100 d-flex flex-column">
                {selected && (
                  <div className="text-left">
                    <Badge>Col</Badge>
                  </div>
                )}
                <h1>Title of the section</h1>
                <p className="text-bold">This is the subtitle of the section with a lot of info and a link to it</p>
              </div>
            </div>
          </div>
          <div
            className={'row position-relative align-items-start row-region-active border mb-l ' + rowClass}
            style={{ minHeight: '200px' }}
          >
            {selected && (
              <div className={'col-xs-12 pb-s '}>
                <Badge>Row</Badge>
              </div>
            )}
            <div className={'col-xs-12 col-md-4 col-xl-4 mb-m ' + colClass}>
              <div className="h-100 d-flex flex-column">
                {selected && (
                  <div>
                    <Badge>Col</Badge>
                  </div>
                )}
                <CardBasicExample className="">
                  <Toggle
                    labelPlacement="right"
                    checked={selected}
                    onChange={() => {
                      setSelected((_selected) => {
                        return !_selected;
                      });
                    }}
                  >
                    {' '}
                    Show regions
                  </Toggle>
                </CardBasicExample>
              </div>
            </div>
            <div className={'col-xs-12 col-md-4 col-xl-4 mb-m ' + colClass}>
              <div className="h-100 d-flex flex-column">
                {selected && (
                  <div>
                    <Badge>Col</Badge>
                  </div>
                )}
                <CardBasicExample className="w-100 " />
              </div>
            </div>
            <div className={'col-xs-12 col-md-4 col-xl-4 mb-m ' + colClass}>
              <div className="h-100 d-flex flex-column">
                {selected && (
                  <div>
                    <Badge>Col</Badge>
                  </div>
                )}
                <CardBasicExample className="w-100 " />
              </div>
            </div>
          </div>
          <div
            className={'row position-relative align-items-center row-region-active border mb-l ' + rowClass}
            style={{ minHeight: '200px' }}
          >
            {selected && (
              <div className={'col-xs-12 pb-s '}>
                <Badge>Row</Badge>
              </div>
            )}
            <div className={'col-xs-12 col-md-4 col-xl-4 mb-m ' + colClass}>
              <div className="h-100 d-flex flex-column">
                {selected && (
                  <div>
                    <Badge>Col</Badge>
                  </div>
                )}
                <CardBasicExample className="">
                  <Toggle
                    labelPlacement="right"
                    checked={selected}
                    onChange={() => {
                      setSelected((_selected) => {
                        return !_selected;
                      });
                    }}
                  >
                    {' '}
                    Show regions
                  </Toggle>
                </CardBasicExample>
              </div>
            </div>
            <div className={'col-xs-12 col-md-4 col-xl-4 mb-m ' + colClass}>
              <div className="h-100 d-flex flex-column">
                {selected && (
                  <div>
                    <Badge>Col</Badge>
                  </div>
                )}
                <CardBasicExample className="w-100 " />
              </div>
            </div>
            <div className={'col-xs-12 col-md-4 col-xl-4 mb-m ' + colClass}>
              <div className="h-100 d-flex flex-column">
                {selected && (
                  <div>
                    <Badge>Col</Badge>
                  </div>
                )}
                <CardBasicExample className="w-100 " />
              </div>
            </div>
          </div>
          <div
            className={'row position-relative align-items-end row-region-active border mb-l ' + rowClass}
            style={{ minHeight: '200px' }}
          >
            {selected && (
              <div className={'col-xs-12 pb-s '}>
                <Badge>Row</Badge>
              </div>
            )}
            <div className={'col-xs-12 col-md-4 col-xl-4 mb-m ' + colClass}>
              <div className="h-100 d-flex flex-column">
                {selected && (
                  <div>
                    <Badge>Col</Badge>
                  </div>
                )}
                <CardBasicExample className="">
                  <Toggle
                    labelPlacement="right"
                    checked={selected}
                    onChange={() => {
                      setSelected((_selected) => {
                        return !_selected;
                      });
                    }}
                  >
                    {' '}
                    Show regions
                  </Toggle>
                </CardBasicExample>
              </div>
            </div>
            <div className={'col-xs-12 col-md-4 col-xl-4 mb-m ' + colClass}>
              <div className="h-100 d-flex flex-column">
                {selected && (
                  <div>
                    <Badge>Col</Badge>
                  </div>
                )}
                <CardBasicExample className="w-100 " />
              </div>
            </div>
            <div className={'col-xs-12 col-md-4 col-xl-4 mb-m ' + colClass}>
              <div className="h-100 d-flex flex-column">
                {selected && (
                  <div>
                    <Badge>Col</Badge>
                  </div>
                )}
                <CardBasicExample className="w-100 " />
              </div>
            </div>
          </div>
          <div
            className={'row position-relative align-items-center row-region-active border mb-l ' + rowClass}
            style={{ minHeight: '200px' }}
          >
            {selected && (
              <div className={'col-xs-12 pb-s '}>
                <Badge>Row</Badge>
              </div>
            )}
            <div className={'col-xs-12 col-md-4 col-xl-4 mb-m align-self-end ' + colClass}>
              <div className="h-100 d-flex flex-column">
                {selected && (
                  <div>
                    <Badge>Col</Badge>
                  </div>
                )}
                <CardBasicExample className="">
                  <Toggle
                    labelPlacement="right"
                    checked={selected}
                    onChange={() => {
                      setSelected((_selected) => {
                        return !_selected;
                      });
                    }}
                  >
                    {' '}
                    Show regions
                  </Toggle>
                </CardBasicExample>
              </div>
            </div>
            <div className={'col-xs-12 col-md-4 col-xl-4 mb-m ' + colClass}>
              <div className="h-100 d-flex flex-column">
                {selected && (
                  <div>
                    <Badge>Col</Badge>
                  </div>
                )}
                <CardBasicExample className="w-100 " />
              </div>
            </div>
            <div className={'col-xs-12 col-md-4 col-xl-4 mb-m align-self-start ' + colClass}>
              <div className="h-100 d-flex flex-column">
                {selected && (
                  <div>
                    <Badge>Col</Badge>
                  </div>
                )}
                <CardBasicExample className="w-100 " />
              </div>
            </div>
          </div>
          <div className={'row position-relative align-items-center row-region-active border mb-l ' + rowClass}>
            {selected && (
              <div className={'col-xs-12 pb-s '}>
                <Badge>Row</Badge>
              </div>
            )}
            <div className={'col-xs-12 col-md-4 col-xl-4 mb-m ' + colClass}>
              <div className="h-100 d-flex flex-column">
                {selected && (
                  <div>
                    <Badge>Col</Badge>
                  </div>
                )}
                <CardBasicExample className="">
                  <div className=" py-xl">
                    The height of this card leads the height of the row. By default the row's height is defined by it's
                    content
                  </div>
                </CardBasicExample>
              </div>
            </div>
            <div className={'col-xs-12 col-md-4 col-xl-4 mb-m ' + colClass}>
              <div className="h-100 d-flex flex-column">
                {selected && (
                  <div>
                    <Badge>Col</Badge>
                  </div>
                )}
                <CardBasicExample className="w-100 " />
              </div>
            </div>
            <div className={'col-xs-12 col-md-4 col-xl-4 mb-m ' + colClass}>
              <div className="h-100 d-flex flex-column">
                {selected && (
                  <div>
                    <Badge>Col</Badge>
                  </div>
                )}
                <CardBasicExample className="w-100 " />
              </div>
            </div>
          </div>
        </div>
      </main>
    </DisplayIndicator>
  );
};
