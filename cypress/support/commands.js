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
    // minor: 'white-circle',
    // moderate: '<p>&#128512;</p>',
    // serious: 'orange-circle',
    // critical: 'red-circle',
    minor: 'Minor severity',
    moderate: 'Moderate severity',
    serious: 'Serious severity',
    critical: 'Critical severity'
}

function callback(violations) {
    violations.forEach(violation => {
        const nodes = Cypress.$(violation.nodes.map(node => node.target).join(','))

        Cypress.log({
            name:`${severityIndicators[violation.impact]} - A11Y - `,
            consoleProps: () => violation,
            $el: nodes,
            message: `[${violation.help}](${violation.helpUrl})`
        })

        violation.nodes.forEach(({ target }) => {
            Cypress.log({
                // name: 'Wrench-tool',
                name: 'Fix',
                consoleProps: () => violation,
                $el: Cypress.$(target.join(',')),
                message: target
            })
        })
    });
}

Cypress.Commands.add("checkPageA11y", (path) => {
    cy.visit(path);
    cy.injectAxe();
    cy.checkA11y(null, null, callback);
})
