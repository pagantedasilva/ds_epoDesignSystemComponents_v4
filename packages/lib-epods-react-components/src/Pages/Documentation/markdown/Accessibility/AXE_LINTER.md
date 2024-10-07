# Axe linter for projects

## Configuration file

To make both the plugin and the GH action work better, we need a configuration file that contains the mappings of the DS components to native HTML components (e.g. `<Checkbox/>` -> `<input type="checkbox/>`). This configuration allows the axe liner to understand our components as native HTML and flag accessibility issues. It is also possible to exclude files that we do not want to be scanned. An example of this file can be found in the [DS repository](https://git.epo.org/design-system/ds_epoDesignSystemComponents_v4/blob/develop/axe-linter.yml), and more information on how this file works can be found in the [official axe documentation](https://docs.deque.com/linter/4.0.0/en/axe-linter-connector#configuration-file).

## Plugin configuration for DS components

It is highly recommended to use the [axe linter plugin](https://marketplace.visualstudio.com/items?itemName=deque-systems.vscode-axe-linter), as it will flag potential accessibility issues while writing code, without having to wait for a gh-action to take place.

## Github action for sonarqube

The [EPO's gh-actions](https://git.epo.org/platform/gh-actions/tree/master/docs) platform already has a built-in action that scans the repository and reports the results to sonarqube. To enable this step, we simply need to add the `staticalAnalysis` section to our configuration, as we can see in the [DS repository](https://git.epo.org/design-system/ds_epoDesignSystemComponents_v4/blob/develop/.github/project.yaml#L6-L11). Once we have this step, we also need to tell the action where to find the configuration file ([DS example](https://git.epo.org/design-system/ds_epoDesignSystemComponents_v4/blob/develop/.github/workflows/pipeline.yaml#L18)). Finally, we need to tell sonarqube where to pick the report from axe linter, to do so we need to add this `sonar.externalIssuesReportPaths=axe-linter-report.json` into the `sonar-project.properties` ([DS example](https://git.epo.org/design-system/ds_epoDesignSystemComponents_v4/blob/develop/sonar-project.properties#L55)).

> [!CAUTION]
> Depending on the size of your repository, this action can take quite a long time (DS scan takes up to 1h). Please take this into account when and where you want to perform this action.
