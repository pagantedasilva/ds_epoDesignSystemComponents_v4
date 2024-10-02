
# NPM (Nexus) to Google Artifact Registry (GAR)

The EPO is changing its package registry, moving away from [Nexus](https://npms.internal.epo.org/) in favour of [GAR](https://console.cloud.google.com/artifacts/npm/p-epo-gar-prj-9a26/europe/npm-standard?project=p-epo-gar-prj-9a26). This means that the packages that were in the old Nexus registry are now in GAR. Also, any new packages made available after 14/07/2024 will no longer be available in Nexus, but only in GAR.

You can find the official announcement on [Slack's announcements channel](https://epodev.slack.com/archives/CM2FVG28N/p1720781389176239), with a summary of the impact of this change, and a link to a [migration guide](https://git.epo.org/platform/tf-artifact-registry/blob/master/docs/migration/npm.md).

Here is a copy of the message:

> This is to remind that on Sunday 14.07.2024
>
> - GitHub runners will be reconfigured to store and fetch NPM packages in Google Artifact Registry (GAR)
> - All packages currently hosted at <https://npms.internal.epo.org> will be migrated to <https://console.cloud.google.com/artifacts/npm/p-epo-gar-prj-9a26/europe/npm-standard?project=p-epo-gar-prj-9a26>
> - npms.internal.epo.org will be switched to read-only mode
>
> Please ensure that you follow the migration guide to configure npm on your local machines and adjust projects' configuration (if needed) to support GAR
> <https://git.epo.org/platform/tf-artifact-registry/blob/master/docs/migration/npm.md>

## Changes for environments using DS

To make it easier for developers and projects using the DS to obtain the latest versions of GAR, we provide a step-by-step guide on how to set it up in your local environment. Please note that all the information provided here is taken from documents available on the EPO's GH, so please check the [migration document](https://git.epo.org/platform/tf-artifact-registry/blob/master/docs/migration/npm.md) for more information.

### Authentication prerequisites

Before making any changes to the configuration of the project, we need to take some steps to get authenticated on the new platform. First, we need to address some [authentication prerequisites](https://git.epo.org/platform/tf-artifact-registry/blob/master/docs/common.md#authentication-prerequisites). First of all, we need to install and configure `gcloud` and synchronise our user account with the `gcp-users`.

> [!TIP]
> If you can go to <https://console.cloud.google.com> and see your user in the top right corner then your account is known to GCP.

1. To install `gcloud` you can do so via the [official website](https://cloud.google.com/sdk/docs/install).
2. To configure `gcloud` please follow the [Google documentation](https://cloud.google.com/sdk/docs/initializing).
3. If your user is not known to GCP, please read [this document](https://git.epo.org/cloud-native-engineering/gcp-requests-docs/wiki/Cloud-Group-User-Sync) for further instructions.

### Authentication and registry change

Now that we have met the requirements and our account is set up, we can proceed with the registry change on our repositories. This process is really straightforward and we just need to follow the steps outlined in this [authentication section of the document](https://git.epo.org/platform/tf-artifact-registry/blob/master/docs/npm-packages.md#authentication).

From the document, we only need to do these two steps to set up the project to get packages from GAR instead of Nexus:

1. Use the authentication helper
   Create a `.npmrc' file in the user's home directory with the following content (if it already exists, overwrite it)

```bash
@epo:registry=<https://europe-npm.pkg.dev/p-epo-gar-prj-9a26/npm-standard/>
@epo-eds:registry=<https://europe-npm.pkg.dev/p-epo-gar-prj-9a26/npm-standard/>
registry=<https://europe-npm.pkg.dev/p-epo-gar-prj-9a26/npm-remote/>
//europe-npm.pkg.dev/p-epo-gar-prj-9a26/npm-standard/:always-auth=true
//europe-npm.pkg.dev/p-epo-gar-prj-9a26/npm-remote/:always-auth=true
//europe-npm.pkg.dev/p-epo-gar-prj-9a26/npm-standard/:_authToken=
//europe-npm.pkg.dev/p-epo-gar-prj-9a26/npm-remote/:_authToken=
```

2. Configure npm to interact with repositories in GAR: `npm_config_registry=https://registry.npmjs.org npx google-artifactregistry-auth`. The `.npmrc` will be modified with refreshed authToken. The `accessToken` is valid for 60 minutes. When it is invalidated, you need to rerun this command.

## Known pitfalls

### GAR in WSL uses NodeJS from Windows host

Depending on your setup, it might happen that if you are using WSL, it is using the Node instance installed on the host (Windows). This will prevent proper configuration of gcloud and produce authentication errors. Please make sure your NodeJS is pointing the proper binary. To check you can simply look at the npm configuration.

```bash
npm config list
```

Here is how the output should look like. Note that the location is not pointing at the `C:/....`, since that would mean WSL is calling the windows' NodeJS binary.

```bash
; "user" config from /home/USER/.npmrc

//europe-npm.pkg.dev/p-epo-gar-prj-9a26/npm-remote/:_authToken = (protected)
//europe-npm.pkg.dev/p-epo-gar-prj-9a26/npm-standard/:_authToken = (protected)

; node bin location = /home/USER/.nvm/versions/node/v20.17.0/bin/node
; node version = v20.17.0
; npm local prefix = /home/USER
; npm version = 10.8.2
; cwd = /home/USER
; HOME = /home/USER
; Run `npm config ls -l` to show all defaults.
```

> [!IMPORTANT]
> The DS team is not involved with this change, we simply made a simplified guide from [the one provided by platform](https://git.epo.org/platform/tf-artifact-registry/blob/master/docs/migration/npm.md). For any issues you can ask on [gcp-ops' slack channel](https://epodev.slack.com/archives/C037VT6982D).
