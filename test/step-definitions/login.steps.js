import { Given, When, Then } from '@cucumber/cucumber'
import { expect } from '@wdio/globals'
import LoginPage from '../pageobjects/login.page.js'
import SecurePage from '../pageobjects/secure.page.js'

Given('I am on the login page', async () => {
    await LoginPage.open()
})

When('I log in with username {string} and password {string}', async (username, password) => {
    await LoginPage.login(username, password)
})

Then('I should see a message containing {string}', async (message) => {
    await expect(SecurePage.flashAlert).toBeExisting()
    await expect(SecurePage.flashAlert).toHaveText(expect.stringContaining(message))
})
