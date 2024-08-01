import React from 'react';
import { Container } from '../../Lib/Container';

export default {
  title: 'CssFramework/GridSession',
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
          <Example1 />
        </div>
      ),
    },
  },
};

const Grid = ({ color = 'bg-canvas', container = 'container-fluid' }: any) => {
  return (
    <div className={`${container} h-100 position-absolute w-100`}>
      <div className="row h-100 border border-light bg">
        <div className="col-xs-1 col-xxl-1 h-100 border border-light">
          <div className={color + ' h-100'}>col 01</div>
        </div>
        <div className="col-xs-1 col-xxl-1 h-100 border border-light">
          <div className={color + ' h-100'}>col 02</div>
        </div>
        <div className="col-xs-1 col-xxl-1 h-100 border border-light">
          <div className={color + ' h-100'}>col 03</div>
        </div>
        <div className="col-xs-1 col-xxl-1 h-100 border border-light">
          <div className={color + ' h-100'}>col 04</div>
        </div>
        <div className="col-xs-1 col-xxl-1 h-100 border border-light">
          <div className={color + ' h-100'}>col 05</div>
        </div>
        <div className="col-xs-1 col-xxl-1 h-100 border border-light">
          <div className={color + ' h-100'}>col 06</div>
        </div>
        <div className="col-xs-1 col-xxl-1 h-100 border border-light">
          <div className={color + ' h-100'}>col 07</div>
        </div>
        <div className="col-xs-1 col-xxl-1 h-100 border border-light">
          <div className={color + ' h-100'}>col 08</div>
        </div>
        <div className="col-xs-1 col-xxl-1 h-100 border border-light">
          <div className={color + ' h-100'}>col 09</div>
        </div>
        <div className="col-xs-1 col-xxl-1 h-100 border border-light">
          <div className={color + ' h-100'}>col 10</div>
        </div>
        <div className="col-xs-1 col-xxl-1 h-100 border border-light">
          <div className={color + ' h-100'}>col 11</div>
        </div>
        <div className="col-xs-1 col-xxl-1 h-100 border border-light">
          <div className={color + ' h-100'}>col 12</div>
        </div>
        <div className="col-xs-1 col-xxl-1 d-none d-xl2-block h-100 border border-light">
          <div className={color + ' h-100'}>col 13</div>
        </div>
        <div className="col-xs-1 col-xxl-1 d-none d-xl2-block h-100 border border-light">
          <div className={color + ' h-100'}>col 14</div>
        </div>
        <div className="col-xs-1 col-xxl-1 d-none d-xl2-block h-100 border border-light">
          <div className={color + ' h-100'}>col 15</div>
        </div>
        <div className="col-xs-1 col-xxl-1 d-none d-xl2-block h-100 border border-light">
          <div className={color + ' h-100'}>col 16</div>
        </div>
        <div className="col-xs-1 col-xxl-1 d-none d-xl2-block h-100 border border-light">
          <div className={color + ' h-100'}>col 17</div>
        </div>
        <div className="col-xs-1 col-xxl-1 d-none d-xl2-block h-100 border border-light">
          <div className={color + ' h-100'}>col 18</div>
        </div>
        <div className="col-xs-1 col-xxl-1 d-none d-xl2-block h-100 border border-light">
          <div className={color + ' h-100'}>col 19</div>
        </div>
        <div className="col-xs-1 col-xxl-1 d-none d-xl2-block h-100 border border-light">
          <div className={color + ' h-100'}>col 20</div>
        </div>
        <div className="col-xs-1 col-xxl-1 d-none d-xl2-block h-100 border border-light">
          <div className={color + ' h-100'}>col 21</div>
        </div>
        <div className="col-xs-1 col-xxl-1 d-none d-xl2-block h-100 border border-light">
          <div className={color + ' h-100'}>col 22</div>
        </div>
        <div className="col-xs-1 col-xxl-1 d-none d-xl2-block h-100 border border-light">
          <div className={color + ' h-100'}>col 23</div>
        </div>
        <div className="col-xs-1 col-xxl-1 d-none d-xl2-block h-100 border border-light">
          <div className={color + ' h-100'}>col 24</div>
        </div>
      </div>
    </div>
  );
};
export const Example1 = () => {
  const [size, setSize] = React.useState(0);
  const [size2, setSize2] = React.useState(0);

  return (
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
        {/** HEADER */}
        <div className="" style={{ zIndex: 2 }}>
          HEADER
        </div>

        {/** MAIN AREA */}
        <div className=" d-flex h-100 overflow-hidden flex-grow-1 position-relative">
          <Grid container="container-fixed" />

          <div className={`bg-color h-100 col-xs-3`} style={{ zIndex: '2' }}>
            <div style={{ width: '300px' }}>{/* <TreeElement /> */}</div>
          </div>

          {/** BODY */}
          <div
            className="d-flex flex-grow-1 border border-light border-left-0"
            style={{ zIndex: '1', maxWidth: '100%' }}
          >
            <div className={`w-100 my-l d-flex position-relative`}>
              <Container
                className={`scrollable-y flex-grow-1 position-absolute w-100 h-100`}
                onChange={(_vars: any, _size: any) => {
                  _size != size2 && setSize2(_size);
                }}
              >
                {/** API */}
                <Grid color="bg-warning" />
              </Container>
            </div>
          </div>
        </div>
      </Container>
    </main>
  );
};
