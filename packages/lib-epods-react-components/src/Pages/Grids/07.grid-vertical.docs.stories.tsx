import React from 'react';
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
        <div className={'h-100 container-fluid position-relative pt-xl mt-n-xl'}>
          <Grid />

          <div
            className={`resizable row position-relative align-items-stretch row-region-active border mb-l mt-xl pt-m flex-column`}
            style={{ height: '400px' }}
          >
            <div className={'col pb-m'}>
              <CardBasicExample className="h-100" title="1">
                <p>Line 01</p>
                <p>Line 02</p>
                <p>Line 03</p>
              </CardBasicExample>
            </div>
            <div className={'col pb-m'}>
              <CardBasicExample className="h-100" title="2">
                <p>Line 01</p>
              </CardBasicExample>
            </div>
            <div className={'col pb-m'}>
              <CardBasicExample className="h-100" title="3">
                <p>Line 01</p>
                <p>Line 02</p>
              </CardBasicExample>
            </div>
            <div className={'col pb-m'}>
              <CardBasicExample className="h-100" title="4">
                <p>Line 01</p>
                <p>Line 02</p>
                <p>Line 03</p>
              </CardBasicExample>
            </div>
            <div className={'col pb-m'}>
              <CardBasicExample className="h-100" title="5">
                <p>Line 01</p>
                <p>Line 02</p>
                <p>Line 03</p>
              </CardBasicExample>
            </div>
            <div className={'col pb-m'}>
              <CardBasicExample className="h-100" title="6">
                <p>Line 01</p>
                <p>Line 02</p>
              </CardBasicExample>
            </div>
            <div className={'col pb-m'}>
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
