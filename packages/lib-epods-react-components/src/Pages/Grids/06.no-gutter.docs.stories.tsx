import React from 'react';
import { Toggle } from '../../Components/Toggle';
import { Grid, DisplayIndicator, CardBasicExample } from './utils';
import { HeaderNeutral } from '../../Components';

export default {
  title: 'CssFramework/Layout/Examples/No Gutter',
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
          <NoGutter />
        </div>
      ),
    },
  },
};

export const NoGutter = () => {
  const [gutter, setGutter] = React.useState<boolean>(true);
  const [grid, setGrid] = React.useState<boolean>(true);
  const _selected = gutter ? '' : 'no-gutter';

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

      <div className="vh-100 w-100 m-0 p-0 overflow-hidden bg-body text-primary d-flex flex-column">
        <HeaderNeutral
          zIndex={101}
          productName="CSS Grids"
          className="mb-s"
          leftLayoutClassname="d-flex py-s align-items-center"
          leftLayout={
            <>
              <Toggle
                labelPlacement="right"
                checked={grid}
                onChange={() => {
                  setGrid((_selected) => {
                    return !_selected;
                  });
                }}
              >
                Toggle grid
              </Toggle>
              <Toggle
                labelPlacement="right"
                className="ml-m"
                checked={gutter}
                onChange={() => {
                  setGutter((_selected) => {
                    return !_selected;
                  });
                }}
              >
                Toggle gutter
              </Toggle>
            </>
          }
        />

        <main
          role="main"
          data-themeswitcher="theme-switcher-control"
          className="vh-100 w-100 m-0 p-0 overflow-hidden bg-body text-primary"
        >
          <div className="h-100 container-fluid position-relative">
            {grid && <Grid gutter={gutter} />}

            <div className="row position-relative pt-xl">
              <div className={'col-xs-6  mb-m col-md-3 order-1 ' + _selected}>
                <CardBasicExample className="w-100 h-100" title="01: col-xs-3" />
              </div>
              <div className={'col order-3 order-md-2  mb-m ' + _selected}>
                <CardBasicExample className="w-100 h-100" title="02: col" />
              </div>
              <div className={'col-xs-6  mb-m col-md-3 order-2 order-md-3 ' + _selected}>
                <CardBasicExample className="w-100 h-100" title="03: col-xs-3" />
              </div>
            </div>
          </div>
        </main>
      </div>
    </DisplayIndicator>
  );
};
