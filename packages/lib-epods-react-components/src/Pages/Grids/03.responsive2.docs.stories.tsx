import React from 'react';
import { Toggle } from '../../Components/Toggle';
import { Grid, CardExample, DisplayIndicator } from './utils';

export default {
  title: 'CssFramework/Layout/Examples/Responsive 2',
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
          <Responsive2 />
        </div>
      ),
    },
  },
};

export const Responsive2 = () => {
  const [selected, setSelected] = React.useState<any>(true);
  const [selected2, setSelected2] = React.useState<any>(false);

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
        <div className="h-100 container-fluid position-relative">
          {selected && <Grid />}

          <div className={'row position-relative pt-xl '}>
            <div className={'col-xs-12 text-center '}>
              <div className="h-100 d-flex flex-column">
                <h1>Title of the section</h1>
                <p className="text-bold">This is the subtitle of the section with a lot of info and a link to it</p>
              </div>
            </div>
          </div>
          <div className={'row position-relative '}>
            <div className={'col-xs-12 text-center '}>
              <div className="bg border-bottom p-m mb-m d-flex justify-content-start">
                <Toggle
                  labelPlacement="right"
                  checked={selected}
                  onChange={() => {
                    setSelected((_selected) => {
                      return !_selected;
                    });
                  }}
                >
                  Toggle grid 1
                </Toggle>
                <Toggle
                  labelPlacement="right"
                  className="ml-l"
                  checked={selected2}
                  onChange={() => {
                    setSelected2((_selected) => {
                      return !_selected;
                    });
                  }}
                >
                  Toggle grid 2
                </Toggle>
              </div>
            </div>
          </div>
          <div className="row position-relative">
            <div className="col-xs-12 col-md-4 col-xl-4 mb-m">
              <CardExample showGrid={selected2} />
            </div>
            <div className="col-xs-12 col-md-4 col-xl-4 mb-m">
              <CardExample showGrid={selected2} />
            </div>
            <div className="col-xs-12 col-md-4 col-xl-4 mb-m">
              <CardExample showGrid={selected2} />
            </div>
          </div>
        </div>
      </main>
    </DisplayIndicator>
  );
};
