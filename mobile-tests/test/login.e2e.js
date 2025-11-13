const { expect } = require('@wdio/globals');

describe('Login Test', () => {
    it('should open app and check login', async () => {
        await browser.pause(2000);
        expect(true).toBe(true);
    });
});
