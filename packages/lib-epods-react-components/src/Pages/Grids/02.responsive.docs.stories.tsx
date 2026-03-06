import React from 'react';
import { Grid, CardBasicExample, DisplayIndicator, CardExample } from './utils';
import { Button, ButtonGroup, HeaderNeutral } from '../../Components';
import { Label } from '../../Components/Typography';

export default {
  title: 'CssFramework/Layout/Examples/Responsive',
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
          <Responsive />
        </div>
      ),
    },
  },
};

export const Responsive = () => {
  const [selected, setSelected] = React.useState<any>([0]);
  const [container, setContainer] = React.useState<string>('container');

  const _containers = ['container', 'container-fluid', 'container-fixed'];

  const onClickHandle = (event: any, index: number) => {
    if (index >= -1) {
      setSelected(index);
      setContainer(_containers[index]);
    }
  };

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
              <Label className="ml-m mr-s">Container: </Label>
              <ButtonGroup theme="toggle" onClick={onClickHandle} mode="radio" selected={selected}>
                <Button ellipsis>Default</Button>
                <Button ellipsis>Fluid</Button>
                <Button ellipsis>Fixed</Button>
              </ButtonGroup>
            </>
          }
        />
        <main
          role="main"
          data-themeswitcher="theme-switcher-control"
          className="min-vh-100 w-100 m-0 p-0 overflow-hidden bg-body text-primary"
        >
          <div className={`${container} h-100 position-relative`}>
            <Grid />
            <div className="row position-relative  pt-xl">
              <div className="col-xs-12 mb-m">
                <CardBasicExample
                  className="h-100 border-info"
                  hideSeparator
                  headerBackground="var(--epods--color-signal-info-bg)"
                >
                  .col-xs-12
                </CardBasicExample>
              </div>
              <div className="col-xs-12 col-md-4 col-xl-4 mb-m">
                <CardBasicExample
                  className="h-100 border-danger"
                  hideSeparator
                  headerBackground="var(--epods--color-signal-error-bg)"
                >
                  .col-xs-12 .col-md-4 .col-xl-4
                </CardBasicExample>
              </div>
              <div className="col-xs-12 col-md-8 col-xl-8 mb-m">
                <CardBasicExample
                  className="h-100 border-danger"
                  hideSeparator
                  headerBackground="var(--epods--color-signal-error-bg)"
                >
                  .col-xs-12 .col-md-8 .col-xl-8
                </CardBasicExample>
              </div>
            </div>
            <div className="row position-relative pb-xl">
              <div className="col-xs-12 col-md-4 mb-m">
                <CardExample showGrid={false} />
              </div>
              <div className="col-xs-12 col-md-4 mb-m">
                <CardExample />
              </div>
              <div className="col-xs-12 col-md-4 mb-m">
                <CardExample />
              </div>
            </div>
          </div>
        </main>
      </div>
    </DisplayIndicator>
  );
};
