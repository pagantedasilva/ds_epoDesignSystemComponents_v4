import React from 'react';
import { Grid, CardExample } from '../utils';
import { DisplayIndicator } from '../../../Utilities/Components/DisplayIndicator';
import { argTypes } from './config/argTypes';

export default {
  title: 'CSS/Utilities/Grid/Container',
  argTypes,
};

const selected2Map = {
  default: 0,
  sidebar: 1,
  'no-gutter': 2,
};
const selected3Map = {
  'show-grid': 0,
  'show-background': 1,
  'show-cards': 2,
};

export const Container = ({ selected2, selected3, container }) => {
  let selected3Arr = Array.isArray(selected3) ? selected3 : [selected3];

  const layoutMode = selected2Map[selected2] ?? 0;
  const displayOptions = selected3Arr.map((opt) => selected3Map[opt]);

  return (
    <DisplayIndicator>
      <div className="vh-100 w-100 m-0 p-0 overflow-hidden bg-body text-primary d-flex flex-column">
        <main role="main" data-themeswitcher="theme-switcher-control" className="m-0 p-0  flex-grow-1">
          <div className={`${container} h-100 position-relative`}>
            {displayOptions.includes(0) && <Grid />}
            <div
              className={`row position-relative h-100 align-content-start ${
                displayOptions.includes(0) ? 'pt-xl' : ''
              }${displayOptions.includes(1) ? ' bg border rounded' : ''}`}
            >
              {layoutMode === 0 && (
                <>
                  <div className={`${!displayOptions.includes(2) ? 'd-none' : ''} col-xs-12 col-md-4 col-xl-4 mb-l`}>
                    <CardExample />
                  </div>
                  <div className={`${!displayOptions.includes(2) ? 'd-none' : ''} col-xs-12 col-md-4 col-xl-4 mb-l`}>
                    <CardExample />
                  </div>
                  <div className={`${!displayOptions.includes(2) ? 'd-none' : ''} col-xs-12 col-md-4 col-xl-4 mb-l`}>
                    <CardExample />
                  </div>
                </>
              )}
              {(layoutMode === 2 || layoutMode === 1) && (
                <>
                  <div className={`col-xs-12 col-md-3 col-xl-3 d-md-block d-none h-100`}>
                    <div className={`${!displayOptions.includes(2) ? 'd-none' : ''} mb-l`}>
                      <CardExample />
                    </div>
                    <div className={`${!displayOptions.includes(2) ? 'd-none' : ''} mb-l`}>
                      <CardExample />
                    </div>
                    <div className={`${!displayOptions.includes(2) ? 'd-none' : ''} mb-l`}>
                      <CardExample />
                    </div>
                  </div>
                  <div className={`col h-100  ${layoutMode === 2 ? 'no-gutter' : ''}`}>
                    <div className="h-100 container-fluid position-relative">
                      {displayOptions.includes(0) && <Grid color="bg-warning" />}
                      <div
                        className={`row position-relative h-100 align-content-start ${
                          displayOptions.includes(0) ? 'pt-xl' : ''
                        }${displayOptions.includes(1) ? ' pb-xl bg border rounded' : ''}`}
                      >
                        <div
                          className={`${
                            !displayOptions.includes(2) ? 'd-none' : ''
                          } order-1 order-xl-1 col-xs-12 col-md-6 col-xl-4 mb-l`}
                        >
                          <CardExample title="001" />
                        </div>
                        <div
                          className={`${
                            !displayOptions.includes(2) ? 'd-none' : ''
                          } order-2 order-xl-2 col-xs-12 col-md-6 col-xl-4 mb-l`}
                        >
                          <CardExample title="002" />
                        </div>
                        <div
                          className={`${
                            !displayOptions.includes(2) ? 'd-none' : ''
                          } order-5 order-xl-3 col-xs-12 col-md-6 col-xl-4 mb-l`}
                        >
                          <CardExample title="003" />
                        </div>
                        <div
                          className={`${
                            !displayOptions.includes(2) ? 'd-none' : ''
                          } order-4 order-xl-4 col-xs-12 col-md-6 col-xl-6 mb-l`}
                        >
                          <CardExample title="004" />
                        </div>
                        <div
                          className={`${
                            !displayOptions.includes(2) ? 'd-none' : ''
                          } order-3 order-xl-5 col-xs-12 col-md-6 col-xl-6 mb-l`}
                        >
                          <CardExample title="005" />
                        </div>
                      </div>
                    </div>
                  </div>
                </>
              )}
            </div>
          </div>
        </main>
      </div>
    </DisplayIndicator>
  );
};
