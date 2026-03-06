import React from 'react';
import { CardBasicExample, DisplayIndicator, Grid } from './utils';

export default {
  title: 'CssFramework/Layout/Examples/Columns/Reordering',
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
          <Reordering />
        </div>
      ),
    },
  },
};

export const Reordering = () => {
  return (
    <DisplayIndicator>
      <main role="main" data-themeswitcher="theme-switcher-control" className="m-0 p-0  flex-grow-1">
        <div className="container position-relative pb-xl">
          <Grid />
          <div className="row position-relative pt-xl">
            <div className="col-xs-12 order-2 col-md-4 order-md-1  mt-m mt-md-0">
              <CardBasicExample title="1">
                <p className="text-bold">.order-2 .order-md-1</p>
              </CardBasicExample>
            </div>
            <div className="col-xs-12 order-1 col-md-8 order-md-2">
              <CardBasicExample title="2">
                <p className="text-bold">.order-1 .order-md-2</p>
              </CardBasicExample>
            </div>
          </div>
          <div className="row position-relative my-xl">
            <div className="col-xs-12 col-sm-4 order-3 order-md-1 mt-m mt-sm-0">
              <CardBasicExample title="1">
                <p className="text-bold">.order-3 .order-md-1</p>
              </CardBasicExample>
            </div>
            <div className="col-xs-12 col-sm-4 order-2 mt-m mt-sm-0">
              <CardBasicExample title="2">
                <p className="text-bold">.order-2</p>
              </CardBasicExample>
            </div>
            <div className="col-xs-12 col-sm-4 order-1 order-md-3 mt-m mt-sm-0">
              <CardBasicExample title="3">
                <p className="text-bold">.order-1 .order-md-3</p>
              </CardBasicExample>
            </div>
          </div>
        </div>
      </main>
    </DisplayIndicator>
  );
};
