import React from 'react';
import { DisplayIndicator, CardBasicExample } from './utils';

export default {
  title: 'CssFramework/Layout/Examples/Columns',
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
          <Columns />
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
        <div>{columnNumber}</div>
      </div>
    );

  return (
    <div className={`${columnClass} h-100 shadow-border`}>
      <div className="h-100 py-l" style={{ backgroundColor: `var(${color})` }}>
        {columnTitle}
      </div>
    </div>
  );
};

const Grid = ({
  columnsKind,
  color,
  text = 'standard',
}: {
  columnsKind: 'autoSize' | 'specificSize';
  color: string; // css variable e.g. --epods--color-yellow-100
  text?: 'inverted' | 'standard';
}) => {
  const array12 = new Array(12).fill(null);
  const array24 = new Array(24).fill(null);
  return (
    <div className={`row bg h-100 w-100 position-absolute ${text === 'inverted' ? 'text-inverted' : ''} text-center`}>
      {array12.map((_, i) => {
        return <Column i={i + 1} kind={columnsKind} color={color} key={`col-${i + 1}`} />;
      })}
      {array12.map((_, j) => {
        return <Column i={j + 13} kind={columnsKind} color={color} key={`col-${j + 13}`} />;
      })}
      {array24.map((_, k) => {
        return <Column i={k + 25} kind={columnsKind} color={color} key={`col-${k + 25}`} />;
      })}
    </div>
  );
};

export const Columns = () => {
  return (
    <DisplayIndicator>
      <main
        role="main"
        data-themeswitcher="theme-switcher-control"
        className="min-vh-100 w-100 m-0 p-0 overflow-hidden bg-body text-primary"
      >
        <div className={`w-100 min-vh-100 my-l position-relative`}>
          <div className="container w-100 vh-100 position-relative">
            <Grid columnsKind="specificSize" color="--epods--color-signal-success-bg-darker" />
            <div className="row position-relative pt-xl">
              <div className="col-xs-12 col-sm-6 col-md-4 col-xxxl-24 mt-m mt-sm-xl">
                <CardBasicExample className="h-100">
                  <p className="text-bold">.col-xs-12 .col-sm-6 .col-md-4 .col-xxxl-24</p>
                </CardBasicExample>
              </div>
              <div className="col mt-m mt-sm-xl">
                <CardBasicExample className="h-100">
                  <p className="text-bold">.col</p>
                </CardBasicExample>
              </div>
              <div className="col mt-m mt-sm-xl">
                <CardBasicExample className="h-100">
                  <p className="text-bold">.col</p>
                </CardBasicExample>
              </div>
              <div className="col d-none d-xxl-block mt-m mt-sm-xl">
                <CardBasicExample className="h-100">
                  <p className="text-bold">.col</p>
                </CardBasicExample>
              </div>
              <div className="col d-none d-xxl-block mt-m mt-sm-xl">
                <CardBasicExample className="h-100">
                  <p className="text-bold">.col</p>
                </CardBasicExample>
              </div>
            </div>
            <div className="row position-relative">
              <div className="col mt-m">
                <CardBasicExample>
                  <p className="text-bold">.col</p>
                </CardBasicExample>
              </div>
              <div className="col mt-m">
                <CardBasicExample>
                  <p className="text-bold">.col</p>
                </CardBasicExample>
              </div>
              <div className="col mt-m">
                <CardBasicExample>
                  <p className="text-bold">.col</p>
                </CardBasicExample>
              </div>
              <div className="col mt-m">
                <CardBasicExample>
                  <p className="text-bold">.col</p>
                </CardBasicExample>
              </div>
            </div>
          </div>
        </div>
        {/* </div> */}
      </main>
    </DisplayIndicator>
  );
};
