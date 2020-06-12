import React, { useState } from "react";
import { Switch, Route } from "react-router-dom";
import { Provider as StyletronProvider } from "styletron-react";
import { Client as Styletron } from "styletron-engine-atomic";
import { Link } from "react-router-dom";

import { Breadcrumbs as EpoBreadcrumbs } from "@epo/epods-react-components";
import { Shell } from "@epo/epods-react-components";
import { FormComponents } from "./Assets/Templates/FormComponents";
import Dashboard from "./Assets/Templates/Dashboard";
import MasterD from "./Assets/Templates/MasterD";
import Playground from "./Assets/Templates/Playground";
import "@epo/css-framework/lib/index.min.css";
import { useHistory } from "react-router-dom";

const engine = new Styletron({ prefix: "epo_" });

const App: React.FC = () => {
  const history = useHistory();

  const bcForm = [{ label: "Home", url: "#" }, { label: "Form Template" }];
  const bcFilter = [{ label: "Home", url: "#" }, { label: "Master detail" }];

  const [isOpenDrawer, setOpenDrawer] = useState<boolean>(false);
  const [itemSelected, setItemSelected] = useState<string>();

  const handleLocation = (location: string, itemName: string) => {
    setOpenDrawer(false);
    setItemSelected(itemName);
    history.push(location);
  };

  const actions = [
    {
      icon: "search",
      action: () => console.log("Search dispathed"),
    },
    {
      icon: "error",
      action: () => console.log("Help dispathed"),
    },
    {
      icon: "settings",
      action: () => console.log("Settings dispathed"),
    },
    {
      icon: "notifications",
      number: 10,
      action: () => console.log("Notification dispathed"),
    },
  ];
  const items = [
    {
      name: "aa",
      label: "Form search",
      icon: "assessment",
      tooltip: "Assessment",
      action: () => handleLocation("/Form", "aa"),
    },
    {
      name: "notifications",
      label: "Notifications",
      icon: "menu",
      url: "#",
      tooltip: "Notification option",
      action: () => handleLocation("/table-filte", "notifications"),
    },
    {
      name: "dosier",
      label: "Dosier search",
      icon: "assessment",
      url: "#",
      action: () => handleLocation("/form", "dosier"),
    },
    {
      name: "oustanding",
      label: "Outstanding",
      icon: "folder",
      tooltip: "Outstanding",
      action: () => handleLocation("/table-filter", "oustanding"),
    },
  ];
  const menu = [
    {
      name: "search_",
      label: "Form",
      icon: "search",
      tooltip: "Assessment",
      action: () => handleLocation("/form", "search"),
    },
    {
      name: "events_",
      label: "Playground",
      icon: "extension",
      tooltip: "Events",
      action: () => handleLocation("/table-filter", "events_"),
    },
    {
      name: "oustanding_",
      label: "Master Detail",
      icon: "folder",
      tooltip: "Outstanding",
      action: () => handleLocation("/playground", "oustanding_"),
    },
  ];

  return (
    <StyletronProvider value={engine}>
      <Shell
        headerAppName={"EPO Product"}
        headerActions={actions}
        headerDrawer={true}
        headerDrawerTitle={"Management tools"}
        headerDrawerItems={items}
        headerIsOpenDrawer={isOpenDrawer}
        onOpenDrawerHeader={(option: boolean) => setOpenDrawer(option)}
        menuItems={menu}
        menuIsExpanded={true}
        headerDrawerItemSelected={itemSelected}
        headerCenterSection={
          <>
            <Link to="/" className="space-inline-m">
              Home
            </Link>
            <Link to="/table-filter" className="space-inline-m">
              Master detail
            </Link>
            <Link to="/form" className="space-inline-m">
              Form
            </Link>
            <Link to="/playground" className="space-inline-m">
              Playground
            </Link>
          </>
        }
      >
        <div className="col-xxxl2-48">
          <div
            className="epo-col epo-flex space-inset-m"
            style={{ flexWrap: "wrap" }}
          >
            <Switch>
              <Route path="/playground">
                <Playground />
              </Route>
              <Route path="/table-filter">
                <EpoBreadcrumbs items={bcFilter}></EpoBreadcrumbs>
                <MasterD />
              </Route>
              <Route path="/form">
                <EpoBreadcrumbs items={bcForm}></EpoBreadcrumbs>
                <FormComponents />
              </Route>

              <Route path="/">
                <Dashboard />
              </Route>
            </Switch>
          </div>
        </div>
      </Shell>
      <div
        className="col-xxxl2-48"
        style={{ background: "#333", color: "#fff" }}
      >
        <div className="space-inset-m">Footer</div>
      </div>
    </StyletronProvider>
  );
};

export default App;
