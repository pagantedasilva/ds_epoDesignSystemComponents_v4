# Synchronize repositories

> ⚠️ **DEPRECATED**
>
> This document is outdated and should not be used for current work. It is kept here for reference only, to provide context on the previous flow. Please refer to [new Synchronizing process between Design System v3 and v4](/index.html?path=/story/documentation-management--sync-management).

At the time of writing this document, the DS has two active versions (v3 & v4). For that reason, we need to periodically move any new features, fixes, etc. that get developed on v3 into v4, we call this process `synchronization` or `sync`.

This process is not direct, since v4 has changes that are not present on v3, thus the resolution of conflicts and review needs to be done by the DS team to ensure a smooth merge. Leveraging Git the steps to do the sync are quite simple to do, on the other had the conflict resolution might be more complex.

Next, we will show the process to sync both repositories, note that all the actions performed here are expected to be done in a cloned version of v4 `~/ds_epoDesignSystemComponents_v4`. The process is quite straightforward, first we will setup the v4 remotes so we can perform the necessary actions (this step will only need to be done once). Then, we will need to bring the changes from v3 to v4 (this is the actual `sync`). Finally, resolve conflicts and make sure everything is as expected in v4.

## New remote

First, we will need to set a new remote branch, in this case will be the v3 repository.

```sh
git remote add upstream https://git.epo.org/web/ds_epoDesignSystemComponents.git
```

This will create a new remote, named `upstream`. This will allow us to easily interact with v3 from v4. If you now get the remote information you should see two of them.

```sh
~/ds_epoDesignSystemComponents_v4$ git remote -v
origin  https://git.epo.org/design-system/ds_epoDesignSystemComponents_v4.git (fetch)
origin  https://git.epo.org/design-system/ds_epoDesignSystemComponents_v4.git (push)
upstream        https://git.epo.org/web/ds_epoDesignSystemComponents.git (fetch)
upstream        https://git.epo.org/web/ds_epoDesignSystemComponents.git (push)
```

## Bring latest v3

This step is the one that will need to be repeated every time we want to bring v3 changes into v4. First, we will checkout a new branch from develop `sync/DD-MM`. Then we will do the following to bring all the latest changes from v3.

```sh
git fetch upstream && git merge upstream/develop
```

This command will bring all the changes from `upstream/develop` into our branch, thus doing the `sync` part. Now the DS developers will need to fix the conflicts, issue a PR and make sure that all the changes are what is expected and working as they should on v4. Please note, that there should be increasingly less conflicts and `sync` as time goes on, to transition fully to v4.
