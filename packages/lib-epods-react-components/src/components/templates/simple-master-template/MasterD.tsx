import { Card } from "components/card";
import { Tab } from "components/tab-motion";
import { Tabs } from "components/tabs-motion";
import React from "react";
import { PanelFilter } from "./PanelFilter";



const MasterD = (_props: any) => {
 /*  const users = [
    { name: "Manuel Cavo", email: "mcalvoca@everis.com", icon: "assessment" },
    { name: "Diego Grande", email: "mcalvoca@everis.com", icon: "menu" },
    { name: "Simon Eastwood", email: "mcalvoca@everis.com", icon: "warning" },
    { name: "Sergi Navarro", email: "mcalvoca@everis.com", icon: "cloud" },
    { name: "Pau Serra", email: "mcalvoca@everis.com", icon: "extension" }
  ]; */

  /* const [isOpenL, setIsOpenL] = React.useState(false);
  function closeL() {
    setIsOpenL(false);
  } */
  const [tabIndex, setTabIndex] = React.useState(0);

/*   const optionButton = (icon: string, tooltip: string) => {
    return (
      <EpoButton
        theme="tertiary compact"
        tooltip={{
          content: tooltip,
          position: "auto"
        }}
      >
        <EpoIcon icon={icon} for="button" />
      </EpoButton>
    );
  };
 */

  return (
        <div className="row epo-flex epo-flex-align-items-stretch">
          <div className="epo-col">
            <div style={{ width: "100%" }}>
              <PanelFilter />
            </div>
          </div>

          <div className="epo-col">
            <div className="space-inset-m" style={{ width: "100%" }}>
              <Tabs>
                <Tab>
                  Tab one
                </Tab>
                <Tab>
                  Tab two
                </Tab>
                <Tab>
                  Tab three
                </Tab>
                <Tab>
                  Tab four
                </Tab>
              </Tabs>
              {tabIndex === 0 && (
                <>
                  <div className="space-inset-m">
                    <Card noMargin title="Header">
                      <p>
                        Proin ut dui sed metus pharetra hend rerit vel non mi.
                        Nulla ornare faucibus ex, non facilisis nisl.
                      </p>
                    </Card>
                    <br />
                    <Card noMargin title="Header">
                      <p>
                        Proin ut dui sed metus pharetra hend rerit vel non mi.
                        Nulla ornare faucibus ex, non facilisis nisl.
                      </p>
                    </Card>
                    <br />
                    <Card noMargin title="Header">
                      <p>
                        Proin ut dui sed metus pharetra hend rerit vel non mi.
                        Nulla ornare faucibus ex, non facilisis nisl.
                      </p>
                    </Card>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
  );
};

export default MasterD;
