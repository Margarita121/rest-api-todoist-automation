const Mocha = require('mocha')
const supertest = require('supertest')

class DiscordReporter extends Mocha.reporters.Spec {
    constructor(runner) {
        super(runner)

        //mod parameter representing module that has been imported
        let configPromise = import('./config.js').then(mod => mod.default || mod)

        runner.on('end', async() => {
            const configModule = await configPromise
            const requestST = supertest(configModule.config[global.env].webHookUrl)
            
            const passes = runner.stats.passes
            const failures = runner.stats.failures
            const duration = runner.stats.duration

            const message = `Mocha tests execution results:\nPassed: ${passes}\nFailed: ${failures}\nDuration: ${duration}ms`

            try {
                await requestST.post('').send({"content": message})
                console.log('Discord notification sent')
            }catch (error){
                console.log('Failed to send Discord notification')
            }
        })
    }
}

module.exports = DiscordReporter