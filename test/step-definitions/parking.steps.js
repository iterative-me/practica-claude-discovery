import { Given, When, Then } from '@cucumber/cucumber'
import { expect } from '@wdio/globals'
import ParkingPage from '../pageobjects/parking.page.js'
import { parseDurationToMinutes, addMinutes, formatDate, formatTime, parseExpectedFee } from '../support/duration.js'

const ENTRY_DATE_TIME = new Date(2025, 0, 1, 0, 0)

Given('a vehicle parks in {string}', async (site) => {
    await ParkingPage.open()
    await ParkingPage.chooseParkingLot(site)
})

When('it stays parked for {string}', async (duration) => {
    const totalMinutes = parseDurationToMinutes(duration)
    const exitDateTime = addMinutes(ENTRY_DATE_TIME, totalMinutes)

    await ParkingPage.setEntryDateTime(formatDate(ENTRY_DATE_TIME), formatTime(ENTRY_DATE_TIME))
    await ParkingPage.setExitDateTime(formatDate(exitDateTime), formatTime(exitDateTime))
    await ParkingPage.calculateCost()
})

Then('the fee charged should be {string}', async (expectedFee) => {
    const actualFeeText = await ParkingPage.getFee()
    const actualAmount = parseFloat(actualFeeText.replace('€', '').replace(',', '.'))

    expect(actualAmount).toEqual(parseExpectedFee(expectedFee))
})
