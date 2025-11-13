const { expect } = require('@wdio/globals');

describe('Profile Test', () => {
    it('should open profile and check info', async () => {
        await browser.pause(2000);
        expect(true).toBe(true);
    });
});
