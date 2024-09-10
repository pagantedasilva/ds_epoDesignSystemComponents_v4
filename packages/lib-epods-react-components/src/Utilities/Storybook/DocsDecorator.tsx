import { Description, DocsContainer, Subtitle } from '@storybook/addon-docs';
import React from 'react';
import { Client as Styletron } from 'styletron-engine-atomic';
import { Provider as StyletronProvider } from 'styletron-react';
import { Dialog } from '../../Components/Dialog';
import { H3, Label } from '../../Components/Typography';
import { Container } from '../../Lib/Container';
import { BaseProvider, Theme, useStyletron } from '../../Themes/';
import { playgroundStyles } from '../../Utilities/utils/Storybook/Customs';
import { FullProps } from './DocsApi';
import { HeaderElement } from './DocsHeader';
import { ExampleItem } from './_helpers';
import { DecoratorProvider, useDecorator } from './decoratorContext';

const engine = new Styletron({ prefix: 'epo-docs-' });

export const Decorator = (
  Primary: any,
  ArgsTable: any,
  PRIMARY_STORY: any,
  examplesJson: any,
  infoDescription: any,
  argTypes: any
) => {
  return {
    docs: {
      container: ({ children, context }: any) => (
        // @ts-ignore
        <DocsContainer context={context}>
          <StyletronProvider value={engine}>
            <BaseProvider theme={Theme}>{children}</BaseProvider>
          </StyletronProvider>
        </DocsContainer>
      ),
      page: () => {
        return (
          <DecoratorProvider>
            <style>{playgroundStyles}</style>
            <Layout
              Primary={Primary}
              ArgsTable={ArgsTable}
              PRIMARY_STORY={PRIMARY_STORY}
              examplesJson={examplesJson}
              infoDescription={infoDescription}
              argTypes={argTypes}
            />
          </DecoratorProvider>
        );
      },
    },
  };
};

export const Layout = ({ Primary, ArgsTable, PRIMARY_STORY, examplesJson, infoDescription, argTypes }: any) => {
  const { state } = useDecorator();
  const [css]: any = useStyletron();
  const [openStory, setOpenStory] = React.useState<any>(false);

  const [size, setSize] = React.useState(0);
  const [size2, setSize2] = React.useState(0);

  return (
    <div data-themeswitcher="theme-switcher-control" className="vh-100 w-100 overflow-hidden text-primary light">
      <Container
        definition={[]}
        className="docstable fullArgs mx-auto h-100 d-flex flex-column"
        onChange={(_vars: any, _size: any) => {
          _size != size && setSize(_size);
        }}
      >
        {/** HEADER */}
        <div className="" style={{ zIndex: 2 }}>
          <HeaderElement
            componentName={infoDescription && infoDescription.name}
            mode={infoDescription.mode}
            examplesJson={examplesJson}
          />
        </div>

        {/** MAIN AREA */}
        <div className={'d-flex h-100 overflow-hidden flex-grow-1 ' + css({ backgroundColor: '#f8f9fa' })}>
          {/** EXPERIMENTAL MODE PAGE */}
          {infoDescription.mode == 'page' && (
            <div className={`bg-color h-100`} style={{ zIndex: '2' }}>
              <div style={{ width: '300px' }}>{/* <TreeElement /> */}</div>
            </div>
          )}

          {/** BODY */}
          <div
            className="d-flex flex-grow-1 bord er bord er-light border-left-0"
            style={{ zIndex: '1', maxWidth: '100%' }}
          >
            <div className={`bg-body w-100 m-s d-flex position-relative`}>
              {/** OVERRIDES PAGE */}
              {state.page == 'overrides' && (
                <div className={`h-100 flex-grow-1 section-overrides`}>
                  {infoDescription.overridesID && infoDescription.overridesID}
                </div>
              )}

              {/** NOT OVERRIDES PAGES */}
              {state.page !== 'overrides' && (
                <Container
                  className={`p-m scrollable-y flex-grow-1 border border-light rounded bg  position-abso lute w-100 h-100`}
                  onChange={(_vars: any, _size: any) => {
                    _size != size2 && setSize2(_size);
                  }}
                >
                  {/** HOME */}
                  <div className={state.page !== 'playground' ? 'd-none' : 'section-playground'}>
                    <Subtitle />
                    <Description />
                    {infoDescription.mode == 'page' && ArgsTable}
                    {infoDescription.mode != 'page' && <Primary />}
                    {infoDescription.mode != 'page' && <ArgsTable story={PRIMARY_STORY} />}
                  </div>

                  {/** API */}
                  <div className={`container-fluid ${state.page !== 'API' ? 'd-none' : 'section-API'}`}>
                    {/* <Props /> */}
                    <FullProps argTypes={argTypes} />
                  </div>

                  {/** EXAMPLES */}
                  <div className={`container-fluid ${state.page !== 'examples' ? 'd-none' : 'section-examples'}`}>
                    <Label>Legend:</Label>
                    <p>
                      <span className={`info table-tag mb-0`}>Basic</span>: Basic examples directly from properites
                    </p>
                    <p>
                      <span className={`info table-tag mb-0`}>Full code</span>: Third-party imports, events
                      managements...
                    </p>
                    <p>
                      <span className={`info table-tag mb-0`}>Pattern</span>: Placing components withing HTML layouts
                      using the DS CSS-Framework
                    </p>

                    {examplesJson &&
                      examplesJson.map((examplesProps: any, i: number) => (
                        <div
                          key={i}
                          className={state.section == examplesProps.group || state.section == 'all' ? '' : 'd-none'}
                        >
                          <div className="mt-xl">
                            <H3 className="mb-s d-flex align-items-end">
                              {<examplesProps.icon size="large" color="var(--epods--color-text-primary)" />}
                              <span className="ml-s">{examplesProps.group}:</span>
                            </H3>
                            <span className="hr mb-s" />
                          </div>
                          <div className="row">
                            {examplesProps.examples.map((exampleProps: any, j: number) => {
                              return (
                                <ExampleItem
                                  containerSize={size2}
                                  key={i + j}
                                  {...exampleProps}
                                  onOpenStory={(url: string) => {
                                    setOpenStory(url);
                                  }}
                                />
                              );
                            })}
                          </div>
                        </div>
                      ))}
                  </div>
                </Container>
              )}
            </div>
          </div>
        </div>
      </Container>
      <Dialog
        layout="full"
        isOpen={!!openStory}
        onClose={() => setOpenStory(false)}
        closeable
        className={css({ marginTop: '45px' })}
        header="Story Example"
        icon="code"
        overrides={{
          Dialog: {
            style: {
              display: 'flex !important',
              flexDirection: 'column !important',
              flexGrow: '1',
              width: 'auto',
            },
          },
        }}
      >
        <iframe src={openStory} title="story frame" className="w-100 flex-grow-1 border border-light rounded"></iframe>
      </Dialog>
    </div>
  );
};
