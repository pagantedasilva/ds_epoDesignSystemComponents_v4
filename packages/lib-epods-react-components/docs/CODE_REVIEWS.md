# Code Reviews

- [Code Reviews](#code-reviews)
  * [Reasons for implementing Code Review](#reasons-for-implementing-code-review)
    + [Commitment and motivation](#commitment-and-motivation)
    + [Communication and shared knowledge](#communication-and-shared-knowledge)
    + [Learning](#learning)
    + [Consistence](#consistence)
- [Methodology](#methodology)
  * [Who should review?](#who-should-review-)
  * [¿What to review?](#-what-to-review-)
    + [Build and Test](#build-and-test)
    + [Purpose](#purpose)
    + [Legibility and style](#legibility-and-style)
    + [Maintainability](#maintainability)
    + [Security](#security)
    + [Software Architecture](#software-architecture)
    + [Performance](#performance)
    + [Others](#others)
  * [Steps to follow](#steps-to-follow)
  * [How to deal with feedback from the Code Review?](#how-to-deal-with-feedback-from-the-code-review-)


## Reasons for implementing Code Review

There are several reasons why this practice is important, however, the main reason is to improve the **quality of the code and create a participatory team culture** of which all developers can join. The most prominent reasons for implementing `Code Review` are described below:

### Commitment and motivation
By including Code Review in the workflow, developers often have a greater commitment to write cleaner code because when you know that your code is going to be revised, you have more caution, more careful about how you are writing the code, increase your commitment to the project and increase the motivation of the developer to be gratified by other colleagues. We all need that someone tell us "good job" and to feel like part of the team. Also is important to accept criticism, leave our pride aside and make sure that these criticisms be always constructives and positives.

### Communication and shared knowledge

One of the biggest problems that can occur in teams, especially in development teams, is **lack of communication**. The project belongs to everyone and the code we implement is the responsibility of all team members. For this reason, it is important that the entire team is aligned on the functionality that is added or is modified. This communication is positive, inclusive and helps to unite the team and to have a greater awareness of what each one is doing, avoiding some typical situations for example, when two team members perform the same task.

### Learning

The Code Review helps to increase the level of quality throughout the company. This is because less experienced developers can quickly learn from those with more experience in the technology being used. Probably a more experienced developer has already had the problems which you are having and will be able to guide you towards the best solution.

### Consistence

Code consistence is important, many times it is noticed that part of the development has been carried out by different people, and as mentioned above, the code is the property and responsibility of the entire team, so it should be uniform. It is important to establish some style rules, mark a folder structure and create common rules. This makes it easier to read the code, avoid errors and improve collaboration when a new developer joins the project, since it will take place in a known and homogeneous environment.

# Methodology

Because of **GitFlow** is being used as a branching methodology in git, when a processing is done, terminate the implementation of a functionality, this should create a _**Pull Request**_ (_Merge Request_ in _GitLab_) from your development branch (_**feature branch**_) to the main repository branch (usually _**development**_). When creating the Merge Request, first could be good to write a properly title and description about the points solved or added with this Merge Request, even if there are any relationed task on Jira, is good to provide url of the task. Next step is one or more reviewers must be assigned who, together with the branch owner, will be responsible for discussing the code revision, validating that added changes are correct and that the code can be mixed in the main branch. Is important that this discussion is generated and that at least one reviewer can provide feedback to the branch owner about the changes. For this task we rely on the GitLab Merge Request functionality from the online environment.

![Code Review Flow](assets/code-review-flow.png)

Once the entire team agrees to accept these changes, Merge Request can be merged into main branch, leaving a history of what has been merged, who are the people involved and which decisions have been made, being fully documented in each change.

It is recommended that these Code Reviews be started once the automatic checks (tests, code style, coverage, static code analysis, etc.) have been successfully completed.


## Who should review?

**Code Reviews does not understand roles in the team.** Being the most experienced person on the team does not mean that your code does not need revision. Also, if the code is flawless, the review provides an opportunity for mentoring and collaboration from the rest of the team. We can all contribute to the Review Code process and the main points, to keep in mind when reviewing another team member's code, are detailed below:

## ¿What to review?

It is important to perform code reviews knowing what to look at. The key points can also be the following:

1. Structure.
2. Style.
3. Logic.
4. Performance.
5. Coverage of the tests.
6. Design.
7. Legibility.
8. Maintainability.
9. Functionality.

We can have automatic checks like static analysis for some things like structure and logic. But others, like design or functionality, specifically a manual review.

Reviewing the code with certain questions in mind can help you focus on the right things. For example, you can evaluate your code to answer questions like the following:

Do I understand what the code does?
Does the code work as expected?
Does the code meet the specific requirements?


### Build and Test

Before the code reviews: **Compile and test**.

Working with a Continuous Integration (CI), it is key to compile and test before doing a manual code review. Ideally, after the tests have passed, the code review will be done and then integrated into the code baseline and implemented.

This ensures stability and doing automatic reviews first will reduce errors and save time in the code review process.


### Purpose

Every change in the repository must have a specific reason (new feature, code refactoring, bug fixes, etc ...).

* **Does the code to review really fulfill this purpose?**  
Check if there is code that goes beyond the stated purpose and that would correspond to other functionality or to the modification of another project. This last especially if we are working in a **monorepo** where it is possible to modify the code of several projects in the same _Merge Request_. Which should not be done.

* **Is the purpose specified properly?**  
If there are doubts when implementing or reviewing the purpose of a functionality, a consensus must be reached with the team or with those responsible of defining the task/functionality.

### Legibility and style

* **Is it understood what the implemented code does in a reasonable time?**
If it is difficult to understand the code that is being reviewed, it is possibly a symptom that there is unnecessary complexity or that the guidelines set forth regarding coding style, code standardization, provision of documentation, etc. have not been followed completely or correctly.

The revision of the code should not take more than 60 min. and no more than 400-500 lines of code should be reviewed. This will also create the culture of trying not to make very large _commits_.

* **Is the implemented flow consistent and are the names of variables and methods easy to follow?**
Check the consistency and semantics of the code and if they offer easy readability and understanding of it.

* **Can you track through multiple files or functions?**
In the event that a functionality involves several files, check that those files are located where they correspond, following a logical and coherent order with respect to the rest of the project.

* **Is the code consistent with the project in terms of style and naming conventions?**
Check if the code follows the naming conventions defined for variables, functions, folders, file names, etc ... and have valid and consistent semantics.

### Maintainability

In this section the maintainability of the code is related to the unit tests implemented since aspects such as the structure of the code, its readability and its documentation are covered with the previous points.

* **Are interesting cases covered?**
Review if the implemented tests add value and are useful or if they have simply been implemented to cover the expected degree of coverage.

* **Are the tests readable?**
Check if the tests are easy to follow.

* **Does this change break the backward compatibility?**
Perform the review of the complete tests to confirm back-compatibility with the existing code.

* **Is the documentation updated?**
Check that documentation exists and it is consistent.

### Security

When applicable, review security-related aspects in the implemented code.
Examples:

* **Is the authorization and authentication implemented properly?**

* **Are configuration files with sensitive information exposed or where should they not be?**

* **There are inputs validation?**

### Software Architecture

Check that the implemented code complies with the defined and approved architecture.

* **Is the software architecture compliant?**

* **Is the built code flexible, scalable and reusable?**

* **Does it meet technical expectations?**

* **Does it comply with SOLID principles?**

* **Do you use design patterns?**

### Performance

When applicable, review performance-related aspects of implemented code such as:

* **Is the cache used correctly?**

* **Are resources used appropriately?**

* **Are performance issues avoided?**

### Others

The revision points described are a small guide to help you get started in the Code Review and can be expanded or improved by adding more questions or points to review as we gain more experience. Similarly, these points may vary depending on the technological _stack_ that we are using in each project.

> This document is open for any member of the team to contribute new questions, details or ideas that help to carry out a quality Code Review.

## Steps to follow

As steps to follow when reviewing the code, a series of steps have been defined with the aim of helping to be as rigorous as possible.

1. **Download the _feature branch_ to check locally.**  
Compile and run the code to verify that the implemented functionality meets the established requirements and that it does not "break" the existing code or functionalities. Also verify that the code passes the tests and meets the required degree of coverage.

2. **Code review**  
   At this point, and based on everything described above, it is usually interesting that the code revision is carried out by several people together, for example a developer / engineer together with the code owner and / or the architect using agile techniques such as _Pair-Programming_. In this way a double purpose will be achieved:

    - Different problems will be detected in the code, in relation to both reviewing a broader code base and contemplating the general design of the product.

    - Learn and teach by tutoring reviews both by who reviews and by who is being reviewed.

    During the review keep in mind the following points:

    - Alert about bad practices and their solution.
    - Mitigate errors in implementation.
    - Pursue homogeneity, consistency, and semantics in the code.
    - Verify that documentation exists and is correctly written.
    - Provide possible optimizations.
    - Delete the _Dead Code_.
    - Avoid technical debt.

3. **Give and receive feedback from the review.**  
   Try to be constructive in the comments, rather than being critical. This can be done by asking questions, rather than making statements. Remember to praise the work alongside constructive comments.

    Giving comments in person, or even doing the review in person as discussed in the previous point, will help to communicate in the right tone.

    Both your code and that of your colleagues will have to be reviewed, so if code reviews are approached as a learning process, everyone wins.

4. **Others.**
    > This guide is open for improvement or extension by any member of the team. Whoever considers it appropriate may include other aspects to take into account that add value.

## How to deal with feedback from the Code Review?

The main purpose of code review is to improve author changes. So let's put the ego aside and be open-minded to accept the reviewer's suggestions and criticism. Each comment should be taken seriously and face-to-face talk if necessary to discuss certain issues. **It is important that this process is not a simple OK or KO.**

**We must highlight both the positive and negative points of the _Pull Request_.** You should respond to each comment and try to explain why certain decisions were made, why there is some function, etc. It is important to be nice and that criticism is constructive. The Code Review is a tool to build and not to generate friction, open your mind to see other points of view and use this practice for the development team to achieve a higher level of maturity.