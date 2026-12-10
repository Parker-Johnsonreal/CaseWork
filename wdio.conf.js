process.loadEnvFile()

export const config = {
    runner: 'local',
    specs: ['./test/specs/**/*.js'],
    maxInstances: 1,
    capabilities: [{ browserName: 'chrome' }],

    baseUrl: 'https://app.thecasework.com/',
    waitforTimeout: 10000,
    logLevel: 'error',

    framework: 'mocha',
    reporters: ['spec'],
    mochaOpts: { timeout: 120000 },
}
