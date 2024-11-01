
Who is who:
===============

| Name         | Project        | Role             | Notes |
|--------------|----------------|------------------|-------|
| Name         | Project        | Role             | Notes |
| Pedro Agante | Design System  | Product Owner    |       |
|              | Design System  | SCRUM master     |       |
|              | Design System  | Technical lead   |       |
|              | Design System  | Technical lead   |       |
|              | Design System  | Developer        |       |
|              | [Product name] | Product owner    |       |
|              | [Product name] | SCRUM master     |       |
|              | [Product name] | Business Analyst |       |
|              | [Product name] | UX custodian     |       |
|              | [Product name] | Technical lead   |       |
|              | [Product name] | UX lead          |       |
|              | [Product name] | A11y lead dev.   |       |
|              | [Product name] | Tester           |       |


**Onboarding:** \[Who is the person that will onboard the project to the DS members\]

**Project basic information:**
==============================

How to information:
-------------------

This section describes where to find the essential information to help developers/designers to unterstand the product.

| Element             | Description                       | Link                                                         |
|---------------------|-----------------------------------|--------------------------------------------------------------|
| Readme              |                                   |                                                              |
| Technical docs      |                                   |                                                              |
| Setup env           |                                   |                                                              |
| Missing information |                                   |                                                              |



Architecture (basic description)
--------------------------------

| --           | Description                                                                                           |Notes                                                       |
|--------------|-------------------------------------------------------------------------------------------------------|------------------------------------------------------------|
| DS version   | Define the version of the DS the project is using.                                                    | v.xxx                                                      |
| Architecture | Define if the application is a monolithic application or it is an application based on Microfrontends | _List the host and MFEs_                                   |
| Architecture | In case the application is based on MFEs. Are some of them shared/re-used on other products           | _List the MFEs used by other products and which products_  |
| Customs      | Is the application using another libraries of components?                                             | [ ]                                                        |
| Customs      | Is the application using the CSS-framework to create layouts?                                         | [ ]                                                        |
| Customs      | Is the application using custom component implementations?                                            | [ ] _List the components_                                  |
| Customs      | Is the application creating custom variants of the DS components?                                     | [ ] _List the components_                                  |



Repositories
------------

**List of repositories:** In case the Product is based on a MFE architecture, 

| Name  | Link | Is the project responsible of this one? | Other projects using it | Notes | 
|-------|------|-----------------------------------------|-------------------------|-------| 
| Host  |      | [ ]                                     |                         |       | 
| MFE 1 |      | [ ]                                     |                         |       | 
| MFE 2 |      | [ ]                                     |                         |       | 
| MFE 3 |      | [ ]                                     |                         |       | 


Users and data information
--------------------------

| Name                                                                  | Description | Notes |
|-----------------------------------------------------------------------|-------------|-------|
| Fake user to work locally                                             |             |       |
| Where to find mock data to work locally                               |             |       |
| API rest description/sources                                          |             |       |
| Is it using and standard way of defining the responses (e.g. HATEOAS) |             |       |
| Is it using BBF (Backend for Frontend)?                               |             |       |
| Is there any tool to review the API like SWAGGER                      |             |       |
| Is the backend implementation part of the project team?               |             |       |
  

**Support scope** 
==================

- [ ] Onboarding to project is required (_Add timing and resources from project_)

**DS collaboration:** At the kickoff meeting, for each row there will be an agreement about how many resources from projects will be allocated to co-works with DS resources.

**DS scope:** full responsibility of  the DS resource

**Product scope:** full responsibility of the Product resources

| Stage                                  | Description     | DS collaboration| DS scope | Product scope |
|----------------------------------------|-----------------|-----------------|----------|---------------|
| Migration of components                | _Add scope...._ | [ ]             | [ ]      | [ ]           |
| Improvements on layouts (ergonomics)   | _Add scope...._ | [ ]             | [ ]      | [ ]           |
| Accessibility issues                   | _Add scope...._ | [ ]             | [ ]      | [ ]           |
| User test without UX designs           | _Add scope...._ | [ ]             | [ ]      | [ ]           |
| Components contribution                | _Add scope...._ | [ ]             | [ ]      | [ ]           |
| Architectural changes                  | _Add scope...._ | [ ]             | [ ]      | [ ]           |
| CSS clean ups                          | _Add scope...._ | [ ]             | [ ]      | [ ]           |
| Resolve conflicts (between MFEs)       | _Add scope...._ | [ ]             | [ ]      | [ ]           |
| Conflicts of MFEs between projects     | _Add scope...._ | [ ]             | [ ]      | [ ]           |
| Fix project bugs                       | _Add scope...._ | [ ]             | [ ]      | [ ]           |
| Performance issues                     | _Add scope...._ | [ ]             | [ ]      | [ ]           |
| Accessibility tests                    | _Add scope...._ | [ ]             | [ ]      | [ ]           |
| Unit testing                           | _Add scope...._ | [ ]             | [ ]      | [ ]           |
| Integration tests                      | _Add scope...._ | [ ]             | [ ]      | [ ]           |
| Security tests                         | _Add scope...._ | [ ]             | [ ]      | [ ]           |
| e2e tests                              | _Add scope...._ | [ ]             | [ ]      | [ ]           |
| Manual tests                           | _Add scope...._ | [ ]             | [ ]      | [ ]           |
| Dynamic deployments                    | _Add scope...._ | [ ]             | [ ]      | [ ]           |
| Production deployments                 | _Add scope...._ | [ ]             | [ ]      | [ ]           |
  

**Project advanced information:**
=================================

Architecture (II)
-----------------

| Question                                                                                           | Answer | Description | Notes | 
|----------------------------------------------------------------------------------------------------|--------|-------------|-------|
| Is the application managing the MFEs following the ReferenceApp from Simon Eastwood?               | [ ]    |             |       |
| How the MFEs do the communications between themselves?                                             | [ ]    |             |       |
| How the application manages the communications/states?                                             | [ ]    |             |       |
| Apart from API communications, is the application using another way of storing data?               | [ ]    |             |       |
| Is the application using complex non-DS EPO-elements (Viewers, Flexlayout, Second windows...)      | [ ]    |             |       |
| Explanation of how the code is organised.                                                          | N/A    |             |       |
| Do the project has dynamic deployments?                                                            | [ ]    |             |       |
| Describe the process to perform deployments                                                        | N/A    |             |       |

  

**In case there is no enough documentation on confluence or any other content manager, create a diagram explaining the architecture of the application**

Development
-----------

| Item                                | Description                                   | Notes |
|-------------------------------------|-----------------------------------------------|-------|
| Browser compatibility               |                                               |       |
| Responsiveness                      |                                               |       |
| Touchable devices compatibility     |                                               |       |
| List of libraries used              | e.g. React router, Redux, Axios, linting,.... |       |
| List of technologies used           | e.g. JS/TS, nodeJS for backend,...            |       |
| Do the project has duplicated code? | Candidate to create a DS pattern              |       |

  


Standardisation
---------------

| Item               | Sub item          | Description                                               |       
|--------------------|-------------------|-----------------------------------------------------------|
| Naming conventions | Folders           | [ ] PascalCase; [ ] upperCase; [ ] snake-case             |
|                    | Files             | [ ] PascalCase; [ ] upperCase; [ ] snake-case             |
| Prettiers          | Config            |                                                           |
| Folder structure   |                   | (utilities, scripts,, components, routes, services, ....) |


API analysis
------------

_Show the most relevant. time-consuming, complex,..._

| API Name | Services | Endpoint | Request type | Request structure | Response structure |
|----------|----------|----------|--------------|-------------------|--------------------|
| ...      |          |          |              |                   |                    |
| ...      |          |          |              |                   |                    |
| ...      |          |          |              |                   |                    |
| ...      |          |          |              |                   |                    |


**Links to documentation:** \[confluence, Swagger,..\]


  
Improvements (detected)
=======================

Performance issues
---------------------
  
| Issue    | Description | Screenshots | How to fix   |
|----------|-------------|-------------|--------------|
| ...      |             |             |              |
| ...      |             |             |              |
| ...      |             |             |              |
| ...      |             |             |              |
  


Accessibility
-------------

| Issue                                  | Description | Screenshots | How to fix   |
|----------------------------------------|-------------|-------------|--------------|
| Keyboard navigation                    |             |             |              |
| Contrasts                              |             |             |              |
| Tooltips                               |             |             |              |
| Icons (intective)                      |             |             |              |
| Form fields                            |             |             |              |
| Labeling                               |             |             |              |
| HTML5 markup (nav, aside, article,...) |             |             |              |
| Heading hierarchy                      |             |             |              |
