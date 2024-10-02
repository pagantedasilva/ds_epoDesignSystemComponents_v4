import React from 'react';
import { Grid, CardBasicExample, DisplayIndicator } from './utils';

export default {
  title: 'CssFramework/Layout/Examples/Responsive 1',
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
						.bg-body.text-primary.position-relative {
							padding: 0 !important;
						}
                        `}
          </style>
          <Responsive1 />
        </div>
      ),
    },
  },
};

export const Responsive1 = () => {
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
			`}
      </style>
      <main
        role="main"
        data-themeswitcher="theme-switcher-control"
        className="vh-100 w-100 m-0 p-0 overflow-hidden bg-body text-primary"
      >
        <div className="h-100 container-fixed position-relative">
          <Grid />
          <div className="row position-relative pt-xl">
            <div className="col-xs-12 mb-m">
              <CardBasicExample
                className="h-100 border-info"
                hideSeparator
                headerBackground="var(--epods--color-signal-info-bg)"
              />
            </div>
            <div className="col-xs-12 col-md-4 col-xl-4 mb-m">
              <CardBasicExample
                className="h-100 border-danger"
                hideSeparator
                headerBackground="var(--epods--color-signal-error-bg)"
              />
            </div>
            <div className="col-xs-12 col-md-8 col-xl-8 mb-m">
              <CardBasicExample
                className="h-100 border-danger"
                hideSeparator
                headerBackground="var(--epods--color-signal-error-bg)"
              />
            </div>
            <div className="col-xs-12 col-md-4 col-xl-4 mb-m">
              <CardBasicExample
                className="h-100 border-dark"
                hideSeparator
                headerBackground="var(--epods--color-bg-heading)"
              />
            </div>
            <div className="col-xs-12 col-md-4 col-xl-4 mb-m">
              <CardBasicExample
                className="h-100 border-dark"
                hideSeparator
                headerBackground="var(--epods--color-bg-heading)"
              />
            </div>
            <div className="col-xs-12 col-md-4 col-xl-4 mb-m">
              <CardBasicExample
                className="h-100 border-dark"
                hideSeparator
                headerBackground="var(--epods--color-bg-heading)"
              />
            </div>
          </div>
        </div>
      </main>
    </DisplayIndicator>
  );
};
