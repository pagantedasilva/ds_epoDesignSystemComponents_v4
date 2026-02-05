import React from 'react';
import { Container } from '../../Lib/Container';
import { DisplayIndicator, Grid as BackgroundGrid, CardBasicExample } from './utils';

export default {
  title: 'CssFramework/Layout/Examples/MixedColumnsAlignment',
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
          <MixedColumnsAlignment />
        </div>
      ),
    },
  },
};

const Column = ({ i, kind, color }: any) => {
  const getColumnClass = (index: number, kind: string): string => {
    const i = Number(index);
    const isAutoSize = kind === 'autoSize';
    const isMoreThanTwelve = i > 12 && i <= 24;
    const isXXXL = i > 24;

    if (isAutoSize) {
      if (isMoreThanTwelve) {
        return 'd-none d-xl2-block col';
      }
      if (isXXXL) {
        return 'd-none d-xxxl-block col';
      }
      return 'd-block col';
    }

    const baseClasses = 'col-md-1 col-xl2-1 col-xxxl-1';

    if (isMoreThanTwelve) {
      return `d-none d-xl2-block ${baseClasses}`;
    }
    if (isXXXL) {
      return `d-none d-xxxl-block ${baseClasses}`;
    }
    return `d-block col-xs-1 ${baseClasses}`;
  };

  const columnClass = getColumnClass(i, kind);
  const columnNumber = String(i).padStart(2, '0');

  const columnTitle =
    kind === 'autoSize' ? (
      <div className="d-none d-md-block">
        <div>col</div>
      </div>
    ) : (
      <div>
        <div className="d-none d-md-block">.col-1</div>
        <div>{columnNumber}</div>
      </div>
    );

  return (
    <div className={`${columnClass} h-100 border-left border-right border-light`}>
      <div className="h-100 pt-m" style={{ backgroundColor: `var(${color})` }}>
        {columnTitle}
      </div>
    </div>
  );
};

const Grid = ({
  columnsKind,
  container,
  color,
  text = 'standard',
}: {
  columnsKind: 'autoSize' | 'specificSize';
  container: string;
  color: string; // css variable e.g. --epods--color-yellow-100
  text?: 'inverted' | 'standard';
}) => {
  return (
    <div className={`${container} w-100 h-md-25 position-relative z-10`}>
      <div className={`row bg h-100 ${text === 'inverted' ? 'text-inverted' : ''} text-center`}>
        {[...Array(12)].map((_, i) => {
          return <Column i={i + 1} kind={columnsKind} color={color} />;
        })}
        {[...Array(12)].map((_, j) => {
          return <Column i={j + 13} kind={columnsKind} color={color} />;
        })}
        {[...Array(24)].map((_, k) => {
          return <Column i={k + 25} kind={columnsKind} color={color} />;
        })}
      </div>
    </div>
  );
};

export const MixedColumnsAlignment = () => {
  const [size, setSize] = React.useState(0);
  const [size2, setSize2] = React.useState(0);

  return (
    <DisplayIndicator>
      <main
        role="main"
        data-themeswitcher="theme-switcher-control"
        className="vh-100 w-100 m-0 p-0 overflow-hidden bg-body text-primary"
      >
        <Container
          definition={[]}
          className="docstable fullArgs mx-auto h-100 d-flex flex-column"
          onChange={(_vars: any, _size: any) => {
            _size != size && setSize(_size);
          }}
        >
          <div className="container">
            <div className="w-100 my-m position-relative">
              <h1>Auto-layout columns and fixed width columns alignment</h1>
              <p className="lead">
                For grids that are the same for the smallest viewports to the largest, use the .col and .col-* classes.
                Specify a numbered class (e.g. .col-6 or .col-sm-6) when you need the column with the fixed maximum
                width (in %), or use combination of both.
              </p>
            </div>
          </div>
          <div className=" d-flex h-100 overflow-hidden flex-grow-1 position-relative">
            <div className={`w-100 my-l d-flex position-relative`}>
              <Container
                className={`scrollable-y flex-grow-1 position-relative w-100 h-100`}
                onChange={(_vars: any, _size: any) => {
                  _size != size2 && setSize2(_size);
                }}
              >
                <div className="container">
                  <BackgroundGrid />
                </div>

                {/* Grid with specific size columns */}
                <Grid
                  columnsKind="specificSize"
                  container="container"
                  color="--epods--color-signal-success-bg-darker"
                />

                {/* Grid with auto size columns */}
                <Grid columnsKind="autoSize" container="container" color="--epods--color-signal-warning-bg-darker" />

                {/* Mixed columns with cards */}
                <div className="container w-100 h-md-25 position-relative z-10 mt-l">
                  <div className="row">
                    <div className="col-xs-12 col-sm-6 col-md-4 col-xxxl-24">
                      <CardBasicExample>
                        <p className="text-bold">.col-xs-12 .col-sm-6 .col-md-4 .col-xxxl-24</p>
                      </CardBasicExample>
                    </div>
                    <div className="col">
                      <CardBasicExample>
                        <p className="text-bold">.col</p>
                      </CardBasicExample>
                    </div>
                    <div className="col">
                      <CardBasicExample>
                        <p className="text-bold">.col</p>
                      </CardBasicExample>
                    </div>
                    <div className="col d-none d-xxl-block">
                      <CardBasicExample>
                        <p className="text-bold">.col</p>
                      </CardBasicExample>
                    </div>
                    <div className="col d-none d-xxl-block">
                      <CardBasicExample>
                        <p className="text-bold">.col</p>
                      </CardBasicExample>
                    </div>
                  </div>
                </div>
              </Container>
            </div>
          </div>
        </Container>
      </main>
    </DisplayIndicator>
  );
};
