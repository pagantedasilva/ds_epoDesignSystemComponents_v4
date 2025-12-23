import axios from 'axios';
import { Issue, Response } from '../types';

interface Config {
  PROJECT: string;
  BASE_URL: string;
}

export const fetchData = async (CONFIG: Config) => {
  let issues: { issues: Issue[] } = { issues: [] };

  const fetchIssues = async (pageNum = 1): Promise<{ issues: Issue[] } | undefined> => {
    const requestedPageSize = 500;

    if (!CONFIG.PROJECT) {
      console.error('ERROR: Please provide a valid project. Usage: tsx getSonarQubeIssues.ts <PROJECT_NAME>');

      process.exit(1);
    }

    console.log(`INFO: Fetching SonarQube issues for ${CONFIG.PROJECT}. Page: ${pageNum}`);

    try {
      const { data, status } = await axios<Response>(
        `${CONFIG.BASE_URL}project=${CONFIG.PROJECT}&ps=${requestedPageSize}&p=${pageNum}`
      );

      if (status === 200) {
        issues = {
          issues: [...issues.issues, ...data.issues],
        };

        if (data.issues.length === 0 || data.paging.pageSize < requestedPageSize) {
          return issues;
        }

        return await fetchIssues(pageNum + 1);
      } else {
        console.error(`Unexpected status code: ${status}`);
      }
    } catch (error: any) {
      console.error(`ERROR: Error while fetching the axe linter data for ${CONFIG.PROJECT} - `, error.message);
    }
  };

  return await fetchIssues();
};
