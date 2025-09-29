import React from 'react';
import { Link } from '../Components/Link';
const packageJson = require('../../package.json');

const libVersion = packageJson.version;
const TITLE = `EPO design system ${libVersion.substring(0, libVersion.lastIndexOf('.'))}`;
const SLACK_LINK = 'https://epodev.slack.com/archives/C088NLLLD60';
const TEAMS_LINK =
  'https://teams.microsoft.com/l/channel/19%3AJlAT_1bVoAXg7fmrosQrq1TkYxc0mwaba9lcfEWpKbA1%40thread.tacv2/DS%20and%20frontend%20developers?groupId=5ec4479f-ee08-4c7a-a8c6-4039ea4c44a9&tenantId=a87b6d3d-d85e-4d9b-8704-6aed76a49444&ngc=true&allowXTenantAccess=true';

const Story = () => (
  <div
    className="p-m"
    style={{
      height: '90vh',
      backgroundSize: 'contain',
      backgroundRepeat: 'no-repeat',
      backgroundImage: "url('./images/header-banner-neutral.png')",
    }}
  >
    <h1>
      {TITLE}
      <br />
      Neutral - for internal digital products
    </h1>
    <p style={{ maxWidth: '400px' }}>
      Contains assets and content guidelines for employee productivity applications, such as search apps and patent
      application processing. Designed with a minimal branding, it is optimised for React-based web applications.
    </p>
    <h2>Channels for developers</h2>
    <p>
      <Link href={SLACK_LINK}>Join our Slack channel</Link>
      <br />
      <Link className="mt-s" href={TEAMS_LINK}>
        Join our Microsoft Teams channel
      </Link>
    </p>
  </div>
);

export default {
  title: 'Design System',
};

export const DesignSystem = Story.bind({});
