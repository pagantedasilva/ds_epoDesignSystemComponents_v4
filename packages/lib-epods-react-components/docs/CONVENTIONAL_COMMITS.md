# Conventional Commits

The [Conventional Commits](https://www.conventionalcommits.org/en/v1.0.0-beta.4/) specification is a lightweight convention on top of commit messages. It provides an easy set of rules for creating an explicit commit history; which makes it easier to write automated tools on top of. This convention dovetails with [SemVer](https://semver.org), by describing the features, fixes, and breaking changes made in commit messages.

The commit message should be structured as follows:

```
<type>[(<scope>)]: <description>
<BLANK LINE>
[<body>]
<BLANK LINE>
[<footer>]
```

The `header` is mandatory and the `scope` of the header is optional.

Usually, `description` must start with an imperative verb.

Any line of the commit message cannot be longer than 100 characters. This allows the message to be easier to read on GitHub as well as in various git tools. Also in case of EPO, commit message cannot be less than 10 characters.

The `footer` should contain a closing reference to an issue if any.

Example:
```
docs(changelog): update changelog to beta.5
```
### Why Use Conventional Commits

-   Automatically generating CHANGELOGs.
-   Automatically determining a semantic version bump (based on the types of commits landed).
-   Communicating the nature of changes to teammates, the public, and other stakeholders.
-   Triggering build and publish processes.
-   Making it easier for people to contribute to your projects, by allowing them to explore a more structured commit history.

### How to use

In order to use **conventional commits** within VSCode, we encourage to use the [Visual Studio Code Commitizen Support](https://marketplace.visualstudio.com/items?itemName=KnisterPeter.vscode-commitizen) extension.

### Naming conventions

The [Angular commit message guidelines](https://github.com/angular/angular/blob/22b96b9/CONTRIBUTING.md#-commit-message-guidelines) is a good starting point with a mature naming convention. However, we can define our own types and scopes that best fit our needs. If this were necessary, it will be debated with all the team.

### Types

The types to use in the commit messages could be the following:

> NOTE: Most of them are obtained from the Angular commit message guidelines.
> Please, don't hesitate to consult this guide to get the best practices.

-   **build**: Changes that affect the build system or external dependencies (example scopes: gulp, broccoli, npm)
-   **ci**: Changes to our CI configuration files and scripts (example scopes: Travis, Circle, BrowserStack, SauceLabs)
-   **docs**: Documentation only changes
-   **feat**: A new feature
-   **fix**: A bug fix
-   **perf**: A code change that improves performance
-   **refactor**: A code change that neither fixes a bug nor adds a feature
-   **style**: Changes that do not affect the meaning of the code (white-space, formatting, missing semi-colons, etc)
-   **test**: Adding missing tests or correcting existing tests
-   **chore**: Update something without impacting the user (ex: bump a dependency in package.json).

## Better _Commit Messages_ and _Pull Requests_

After commit message, ensure your branch is updated with main branch (in this project `feature/pre-master`) before making a Pull Request, and resolve all conflicts, if there are any, to make it properly, ensure that follows these steps:

		1. git add, git commit, git push 
		2. git checkout feature/pre-master
		3. git fetch 
		4. git pull 
		5. git checkout feature/my_branch
		6. git merge feature/pre-master

When you make a `Merge Request` remember to **specify a properly title and description** adding a list about what features or fixes adds your code, also can specify number of JIRA ticket/issue that are resolving with this Merge Request.

Here are some references to good articles that shows how to write better commit messages and make better Pull Requests that allows us to track changes in an incremental and descriptive form.

1. [How to Write a Git Commit Message](https://chris.beams.io/posts/git-commit/)
2. [Crafting the perfect Pull Request](https://medium.com/iqoqo-engineering/crafting-the-perfect-pull-request-699ab321727f)
