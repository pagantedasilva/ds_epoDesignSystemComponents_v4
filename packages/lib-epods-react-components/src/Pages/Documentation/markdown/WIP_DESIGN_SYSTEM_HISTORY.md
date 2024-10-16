# History

|![pr preview GitHub actions](images/History.png)|
|:--:|
|_History of the Design system_|

### First Stage: Initial UX Assessment
- **Workshops with project leaders:**  
Workshops were held with key project leaders to gain an in-depth understanding of the EPO, its product ecosystem, the teams involved, and the challenges they face.

- **Product analysis:**  
A thorough analysis of various representative products was conducted, providing a deep immersion into the product ecosystem.

- **Product evaluation:**  
Through workshops and interviews with the EPO teams, the UI/UX, content, and digital accessibility of key products were assessed.

- **User interviews:**  
Interviews with internal users were conducted to better understand their daily needs and expectations regarding the Design System.

---

### Second Stage: Research and Proof of Concepts
- **Technologies:**  
Various technical solutions were explored for the system design. At this stage, React was not yet the primary development library, so different proofs of concept were made with **React** and **Web Components**.

- **Library analysis:**  
An analysis of different component libraries was carried out with the goal of creating a component library based on open-source solutions. The analysis considered factors such as:
  - Accessibility level
  - Code maturity
  - Community and support
  - Repository activity
  - Adaptability and customization capabilities of the components

---

### Third Stage: Work Model
- **UX CI/CD:**  
A work model involving UX, accessibility, and development departments was defined in a continuous integration and deployment (CI/CD) flow.

- **Scope and roadmap:**  
The project scope and a roadmap for the next phases were established.

- **Documentation:**  
Documentation was structured using:
  - Drupal
  - Storybook
  - Confluence (later migrated to other tools)

---

### Fourth Stage: Release 1.0
- **First version:**  
The first version of the Design System was released, based on a combination of libraries such as **Baseweb (React)** and **Vaadin (Web Components)**.

- **Technical solution:**  
“Compatibility layers” were created to allow React components to be used as Web Components and vice versa.

- **Detected issues:**  
Some limitations were identified in this solution, especially in extreme cases of component nesting.

---

### Fifth Stage: Release 2.0
- **React adoption:**  
The EPO decided to use the Design System exclusively for React-based applications. Web Component-based elements were replaced by React components.

- **Official adoption:**  
This was the first version officially used by other projects in the company.

---

### Sixth Stage: Governance and Collaboration Model
- **Governance:**  
With several projects using the Design System, a hybrid governance model was established. The Design System team acts as the custodian, but other projects can contribute and collaborate when specific needs arise.

- **Contribution model:**  
A clear flow was defined for how other projects can collaborate with the Design System under certain conditions, ensuring controlled yet open contributions.

---

### Seventh Stage: Release 3.0
- **Architectural shift:**  
A major change in the Design System architecture was made, adapting it for the usage under microfrontends architecture of products.

- **PrimeReact:**  
**PrimeReact** was established as another of the official component library, the table is one of the key component.

---

### Eighth Stage: Adoption and Project Support
- **Project support:**  
A formal support program was launched to assist projects adopting the Design System, providing technical help and facilitating the integration of new components.

- **Analytics:**  
Analytics tools were implemented to measure adoption rates, evaluate usage, and assess the impact on user experience and development efficiency.

---

### Ninth Stage: Release 4.0 and Corporate Assets
- **Theme Designer:**  
A theme customization tool was introduced, allowing teams to adapt the appearance of components to meet the needs of each project while maintaining corporate visual consistency.

- **Corporate package:**  
A corporate package was developed, including styles, logos, fonts, and other branding elements, enabling efficient alignment with the company’s visual identity.

- **Release 4.0:**  
The 4.0 version of the Design System was released, featuring a smooth migration to the updated component library, ensuring compatibility and facilitating upgrades for existing projects.
