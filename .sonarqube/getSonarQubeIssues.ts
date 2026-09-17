import { dirname, resolve } from 'node:path';
import { parseArgs } from 'node:util';
import { fetchData } from './helpers/fetchData';
import fs from 'node:fs';
import { fileURLToPath } from 'node:url';
import { Issue, SEVERITY } from './types';

const { positionals } = parseArgs({
  args: process.argv.slice(2),
  options: {},
  allowPositionals: true,
  strict: true,
});

const CONFIG = {
  PROJECT: positionals[0] ?? '',
  BASE_URL: 'https://sonarqube.internal.epo.org/api/issues/list?',
  ISSUES_SUMMARY_FILENAME: './data/components-issues-summary.json',
  DETAILED_ISSUES_FILENAME: './data/detailed-issues-data.json',
  CREATED_AFTER: positionals[1] ?? '',
};

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

(async () => {
  const DSSonarQubeIssues = await fetchData(CONFIG);

  const grouped: { [key: string]: Issue[] } = {};

  if (!DSSonarQubeIssues?.issues) return;

  for (const issue of DSSonarQubeIssues.issues) {
    const match = /Components\/(.+?)(\/|$)/.exec(issue.component);
    const componentName = match ? match[1] : issue.component;

    if (!grouped[componentName]) grouped[componentName] = [];

    grouped[componentName].push(issue);
  }

  const components: { [key: string]: { [key: string]: number } } = {};

  for (const component in grouped) {
    const componentIssues = grouped[component].reduce(
      (acc, curr) => {
        const severity = curr.severity.toUpperCase();
        if (severity in acc) acc[severity as keyof typeof SEVERITY] += 1;
        return acc;
      },
      { BLOCKER: 0, CRITICAL: 0, MAJOR: 0, MINOR: 0, INFO: 0 } as Record<keyof typeof SEVERITY, number>
    );
    components[component] = componentIssues;
  }

  const issuesSummary = {
    total: DSSonarQubeIssues.issues.length,
    components,
  };

  const filteredData = {
    issues: grouped,
  };

  fs.writeFile(resolve(__dirname, CONFIG.ISSUES_SUMMARY_FILENAME), JSON.stringify(issuesSummary, null, 2), (err) => {
    if (err) {
      console.error('ERROR: Error while writing the file.', err);

      process.exit(1);
    } else {
      console.log(`INFO: File '${CONFIG.ISSUES_SUMMARY_FILENAME}' written successfully for: ${CONFIG.PROJECT}`);
    }
  });

  fs.writeFile(resolve(__dirname, CONFIG.DETAILED_ISSUES_FILENAME), JSON.stringify(filteredData, null, 2), (err) => {
    if (err) {
      console.error('ERROR: Error while writing the file.', err);

      process.exit(1);
    } else {
      console.log(`INFO: File '${CONFIG.DETAILED_ISSUES_FILENAME}' written successfully for: ${CONFIG.PROJECT}`);
    }
  });
})();
