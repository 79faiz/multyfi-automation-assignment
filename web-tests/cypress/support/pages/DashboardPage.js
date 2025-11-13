// cypress/support/pages/DashboardPage.js
class DashboardPage {
  // Try several ways to open History / Transactions
  openHistory() {
    // Try common text labels first (case-insensitive)
    cy.contains(/History|Transactions|Transaction History|Orders/i, { timeout: 15000 })
      .then($el => {
        if ($el && $el.length) {
          cy.wrap($el).first().click({ force: true });
          return;
        }
        // If not found by text, try hrefs / attributes
        cy.get('a[href*="history"], a[href*="transaction"], a[href*="transactions"]', { timeout: 8000 })
          .then($a => {
            if ($a && $a.length) {
              cy.wrap($a).first().click({ force: true });
              return;
            }
            // Try aria/data attributes or icon-only buttons as a last resort
            cy.get('button[aria-label*="history"], [data-testid="history"], [data-cy="history"], a[title*="History"]', { timeout: 8000 })
              .then($x => {
                if ($x && $x.length) {
                  cy.wrap($x).first().click({ force: true });
                  return;
                }
                // If still not found, try icon buttons (very last resort)
                cy.get('a:has(svg), button:has(svg)', { timeout: 8000 })
                  .then($icons => {
                    // try to click the icon whose title/aria matches or first visible
                    const candidate = $icons.filter((i, el) => {
                      const t = el.getAttribute('title') || el.getAttribute('aria-label') || '';
                      return /history|transaction|transactions|orders/i.test(t);
                    });
                    if (candidate && candidate.length) {
                      cy.wrap(candidate.first()).click({ force: true });
                    } else if ($icons && $icons.length) {
                      // last fallback: click first visible icon (risky)
                      cy.wrap($icons.first()).click({ force: true });
                    } else {
                      // nothing found — throw readable error
                      throw new Error('Could not find History/Transactions link/button in navigation. Run the debug helper to inspect DOM.');
                    }
                  });
              });
          });
      });
  }

  // Verify the history view loaded
  verifyHistoryVisible() {
    cy.contains(/Transaction History|History|Transactions/i, { timeout: 15000 }).should('be.visible');
    cy.get('table, .MuiTable-root, .history-list', { timeout: 15000 }).should('exist');
  }
}

export default new DashboardPage();
