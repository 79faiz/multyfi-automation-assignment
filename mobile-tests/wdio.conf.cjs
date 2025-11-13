exports.config = {
  runner: 'local',
  path: '/wd/hub',
  port: 4723,
  specs: [
      './test/**/*.e2e.js'
  ],
  maxInstances: 1,
  capabilities: [{
    platformName: 'Android',
    'appium:platformVersion': '14',
    'appium:deviceName': 'RZCT3189MJT',
    'appium:automationName': 'UiAutomator2',
    'appium:appPackage': 'com.multyfi.app',
    'appium:appActivity': '.MainActivity',
    'appium:noReset': true,       // important
    'appium:fullReset': false
}]
,
  logLevel: 'info',
  framework: 'mocha',
  reporters: ['spec'],

  // Add this to disable TypeScript / ts-node hooks
  autoCompileOpts: {
      autoCompile: false,
      tsNodeOpts: {
          transpileOnly: true,
      }
  },

  mochaOpts: {
      ui: 'bdd',
      timeout: 60000
  }
};
