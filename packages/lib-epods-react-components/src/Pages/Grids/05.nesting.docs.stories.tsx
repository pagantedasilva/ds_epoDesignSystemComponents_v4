import React from 'react';
import { CardBasicExample, DisplayIndicator, Grid } from './utils';
import { Toggle } from '../../Components';

export default {
  title: 'CssFramework/Layout/Examples/Nesting',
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
          <Nesting />
        </div>
      ),
    },
  },
};

export const Nesting = () => {
  const [showGrid, setShowGrid] = React.useState(true);

  return (
    <DisplayIndicator>
      <main role="main" data-themeswitcher="theme-switcher-control" className="m-0 p-0  flex-grow-1">
        <div className="container position-relative overflow-hidden">
          {showGrid && <Grid />}
          <div className="col-12 d-flex justify-content-between align-items-center mt-xl">
            <h2 className="position-relative">Level 1</h2>
            <Toggle
              checked={showGrid}
              onChange={() => {
                setShowGrid((_selected) => {
                  return !_selected;
                });
              }}
            >
              Toggle grid
            </Toggle>
          </div>
          <div className={`row position-relative`}>
            <div className="col-sm-4">
              <div className={`h-100`}>
                <CardBasicExample className="w-100 " />
              </div>
            </div>
            <div className={`col-sm-8 position-relative border-rightt`}>
              {showGrid && <Grid color="bg-warning" />}
              <div className={`h-100 w-100 position-relative `}>
                <h3 className={`${showGrid ? 'mt-xl' : 'mt-0'}`}>Level 2</h3>
                <div className="row mb-l">
                  <div className="col-sm-4 position-relative">
                    <CardBasicExample>
                      <img className="w-100 h-auto" src="https://picsum.photos/130" alt="an abstract background" />
                      <p>.col-sm-4</p>
                    </CardBasicExample>
                  </div>
                  <div className="col-sm-4">
                    <CardBasicExample>
                      <img className="w-100 h-auto" src="https://picsum.photos/130" alt="an abstract background" />
                      <p>.col-sm-4</p>
                    </CardBasicExample>
                  </div>
                  <div className="col-sm-4">
                    <CardBasicExample>
                      <img className="w-100 h-auto" src="https://picsum.photos/130" alt="an abstract background" />
                      <p>.col-sm-4</p>
                    </CardBasicExample>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </DisplayIndicator>
  );
};
