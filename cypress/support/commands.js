// ***********************************************
// This example commands.js shows you how to create various custom commands and overwrite existing commands.
//
// For more comprehensive examples of custom commands please read more here: https://on.cypress.io/custom-commands
// ***********************************************
//
// -- This is a parent command --
// Cypress.Commands.add('login', (email, password) => { ... })
//
// -- This is a child command --
// Cypress.Commands.add('drag', { prevSubject: 'element'}, (subject, options) => { ... })
//
// -- This is a dual command --
// Cypress.Commands.add('dismiss', { prevSubject: 'optional'}, (subject, options) => { ... })
//
// -- This will overwrite an existing command --
// Cypress.Commands.overwrite('visit', (originalFn, url, options) => { ... })
// ***********************************************

const severityIndicators = {
    minor: '⚪',
    moderate: '🟡',
    serious: '🟠',
    critical: '🔴'
}

// Shows severity indicators and where to fix on the cypress-axe report
// It also displays a help URL sending the user to a deque-university page
export function reportConfig(violations) {
    violations.forEach(violation => {
        const nodes = Cypress.$(violation.nodes.map(node => node.target).join(','))

        Cypress.log({
            name: `${severityIndicators[violation.impact]} - Help URL - `,
            consoleProps: () => violation,
            $element: nodes,
            message: `[${violation.help}](${violation.helpUrl})`
        })

        violation.nodes.forEach(({ target }) => {
            Cypress.log({
                name: `🛠- Fix element -`,
                consoleProps: () => violation,
                $element: Cypress.$(target.join(',')),
                message: target
            })
        })
    });
}

// function to call on the tests (checkPageA11y)
Cypress.Commands.add("visitPage", (path) => {
    const localhost = "localhost:63880/";
    cy.visit(localhost + path);
    cy.injectAxe();
    // cy.checkA11y(null, null, reportConfig);
})
