import { Given, When, Then } from '@cucumber/cucumber'
import { expect } from '@wdio/globals'
import WebParkPage from '../pageobjects/webpark.page.js'

Given('a vehicle parks in {string}', async (site) => {
    await WebParkPage.open()
    await WebParkPage.selectParkingSite(site)
})

When('the vehicle stays for {string}', async (duration) => {
    await WebParkPage.setStayDuration(duration)
    await WebParkPage.calculateCost()
})

Then('the parking fee should be {string}', async (expectedFee) => {
    const actualFee = await WebParkPage.getFee()
    const expectedAmount = expectedFee.replace('€', '').trim()
    await expect(actualFee).toBe(expectedAmount)
})
