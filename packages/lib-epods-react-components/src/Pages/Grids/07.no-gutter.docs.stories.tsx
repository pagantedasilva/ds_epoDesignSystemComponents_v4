import React from 'react';
import { Toggle } from '../../Components/Toggle';
import { Grid, CardExample, DisplayIndicator, CardBasicExample } from './utils';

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
  const [gutter, setGutter] = React.useState<any>(true);
  const [grid, setGrid] = React.useState<any>(true);
  const [selected, setSelected] = React.useState<any>(true);
  const [selected2, setSelected2] = React.useState<any>(true);
  const _gutter = gutter ? '' : 'no-gutter';
  const _selected = selected2 ? '' : 'col-sm-no-gutter col-md-gutter';
  const _selected2 = selected2 ? '' : 'col-no-gutter-left';
  const _selected3 = selected2 ? '' : 'col-no-gutter-right';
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
        <div className="bg border-bottom p-m d-flex justify-content-start position-relative">
          <h4 className="my-xs">Header outside from the container</h4>
        </div>
        <div className="h-100 container-fluid position-relative">
          {grid && <Grid gutter={gutter} />}

          <div className={'row position-relative'}>
            <div className={'col-xs-12 text-center '}>
              <div className="h-100 pt-xl ">
                <h1>Title of the section</h1>
                <p className="text-bold">This is the subtitle of the section with a lot of info and a link to it</p>
              </div>
            </div>
          </div>
          <div className={'row position-relative mt-xl'}>
            <div className={'col-xs-12 text-center ' + _selected}>
              <div className="bg border-bottom p-m mb-m d-flex justify-content-start">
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
                  Toggle grid gutter
                </Toggle>
                {/* <Toggle
									labelPlacement='right'
									className='ml-m'
									checked={selected}
									onChange={() => {
										setSelected(_selected => {
											return !_selected;
										});
									}}
								>
									Toggle header gutter
								</Toggle> */}
                <Toggle
                  labelPlacement="right"
                  className="ml-m"
                  checked={selected2}
                  onChange={() => {
                    setSelected2((_selected) => {
                      return !_selected;
                    });
                  }}
                >
                  Toggle side cards gutter
                </Toggle>
              </div>
            </div>
          </div>
          <div className="row position-relative pt-m">
            <div className={'col-xs-6  mb-m col-md-3 order-1 ' + _selected2}>
              <CardBasicExample className="w-100 h-100" title="01: col-xs-3" />
            </div>
            <div className={'col order-3 order-md-2  mb-m ' + _selected}>
              <CardBasicExample className="w-100 h-100" title="02: col" />
            </div>
            <div className={'col-xs-6  mb-m col-md-3 order-2 order-md-3 ' + _selected3}>
              <CardBasicExample className="w-100 h-100" title="03: col-xs-3" />
            </div>
          </div>
        </div>
      </main>
    </DisplayIndicator>
  );
};

// export const SubcontainerNoGutter = () => {
// 	const [gutter, setGutter] = React.useState<any>(true);

// 	return (
// 		<main role="main" data-themeswitcher="theme-switcher-control" className="vh-100 w-100 m-0 p-0 overflow-hidden bg-body text-primary">
// 			<div className="h-100 container position-relative">
// 				<Grid gutter={gutter} />
// 				<div className={"row position-relative mt-xl"}>
// 					<div className={"col-xs-12 text-center "}>
// 						<div className="bg border-bottom p-m mb-m d-flex justify-content-end">
// 							<Toggle labelPlacement='left'
// 								checked={gutter}
// 								onChange={() => { setGutter((_selected) => { return !_selected }) }}>
// 								Toggle right Card</Toggle>
// 						</div>
// 					</div>
// 				</div>
// 				<div className="row h-100">
// 					<div className="col-xs-3 bg-heading h-100"></div>
// 					<div className="col no-gutter h-100">
// 						<div className="h-100 container-fluid position-relative my-l">
// 							<Grid color="bg-warning" />
// 							<div className="row position-relative pt-xl">
// 								<div className="col-xs-4">
// 									<CardExample />
// 								</div>
// 								<div className="col-xs-4">
// 									<CardExample />
// 								</div>
// 								<div className="col-xs-4">
// 									<CardExample />
// 								</div>
// 							</div>
// 						</div>
// 					</div>
// 				</div>
// 			</div>
// 		</main>
// 	);
// };
