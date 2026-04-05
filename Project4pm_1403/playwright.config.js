
const { defineConfig} = require('@playwright/test');
module 
.exports = defineConfig({
    testDir: './tests',
    timeout: 30000,
    retires:0,
    use : {

        headless : false,

    }
})