import React from 'react';
import { CardBasicExample, DisplayIndicator, Grid } from './utils';

export default {
  title: 'CssFramework/Layout/Examples/Columns/Offsetting',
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
              .p-steps-title {
                display: none !important;
              }
            `}
          </style>
          <Offsetting />
        </div>
      ),
    },
  },
};

export const Offsetting = () => {
  return (
    <DisplayIndicator>
      <main role="main" data-themeswitcher="theme-switcher-control" className="m-0 p-0  flex-grow-1">
        <div className="container position-relative pb-xl">
          <Grid />
          <h2 className="position-relative text-center pt-xl">Shift classes</h2>
          <div className="row position-relative">
            <div className="col-xs-12 col-sm-6 col-sm-shift-4">
              <CardBasicExample>
                <p className="text-bold">.col-xs-12 .col-sm-6 .col-sm-shift-4</p>
              </CardBasicExample>
            </div>
            <div className="col-xs-12 col-sm-6 col-sm-shift-2 mt-m">
              <CardBasicExample>
                <p className="text-bold">.col-xs-12 .col-sm-6 .col-sm-shift-2</p>
              </CardBasicExample>
            </div>
          </div>
          <h2 className="position-relative text-center mt-xl">Margin utilities</h2>
          <div className="row position-relative">
            <div className="col-xs-12 col-sm-6 mx-auto">
              <CardBasicExample>
                <p className="text-bold">.col-xs-12 .col-sm-6 .mx-auto</p>
              </CardBasicExample>
            </div>
            <div className="col-xs-12 col-sm-6 ml-xl mt-m">
              <CardBasicExample>
                <p className="text-bold">.col-xs-12 .col-sm-6 .ml-xl</p>
              </CardBasicExample>
            </div>
          </div>
        </div>
      </main>
    </DisplayIndicator>
  );
};
