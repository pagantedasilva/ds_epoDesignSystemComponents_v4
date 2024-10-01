import { spawn } from 'child_process';
import React from 'react';
import { Badge } from '../../Components/Badge';
import { Toggle } from '../../Components/Toggle';
import { Grid, CardBasicExample, DisplayIndicator } from './utils';

export default {
  title: 'CssFramework/Layout/Examples/Grid Vertical',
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
          <GridVertical />
        </div>
      ),
    },
  },
};

export const GridVertical = () => {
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
          <Grid />

          <div className={'row position-relative ' + rowClass}>
            <div className={'col-xs-12 text-center ' + colClass}>
              <div className="h-100 d-flex flex-column">
                <h1>Title of the section</h1>
                <p className="text-bold">This is the subtitle of the section with a lot of info and a link to it</p>
              </div>
            </div>
          </div>
          <div
            className={
              'resizable row position-relative align-items-stretch row-region-active border mb-l flex-column' + rowClass
            }
            style={{ height: '400px' }}
          >
            <div className={'p-gutter flex-grow-1 pb-m '}>
              <CardBasicExample className="h-100" title="1">
                <p>Line 01</p>
                <p>Line 02</p>
                <p>Line 03</p>
              </CardBasicExample>
            </div>
            <div className={'p-gutter flex-grow-1 pb-m '}>
              <CardBasicExample className="h-100" title="2">
                <p>Line 01</p>
              </CardBasicExample>
            </div>
            <div className={'p-gutter flex-grow-1 pb-m '}>
              <CardBasicExample className="h-100" title="3">
                <p>Line 01</p>
                <p>Line 02</p>
              </CardBasicExample>
            </div>
            <div className={'p-gutter flex-grow-1 pb-m '}>
              <CardBasicExample className="h-100" title="4">
                <p>Line 01</p>
                <p>Line 02</p>
                <p>Line 03</p>
              </CardBasicExample>
            </div>
            <div className={'p-gutter flex-grow-1 pb-m '}>
              <CardBasicExample className="h-100" title="5">
                <p>Line 01</p>
                <p>Line 02</p>
                <p>Line 03</p>
              </CardBasicExample>
            </div>
            <div className={'p-gutter flex-grow-1 pb-m '}>
              <CardBasicExample className="h-100" title="6">
                <p>Line 01</p>
                <p>Line 02</p>
              </CardBasicExample>
            </div>
            <div className={'p-gutter flex-grow-1 pb-m '}>
              <CardBasicExample className="h-100" title="7">
                <p>Line 01</p>
              </CardBasicExample>
            </div>
          </div>
        </div>
      </main>
    </DisplayIndicator>
  );
};
