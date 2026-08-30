import { $, browser } from '@wdio/globals'
import Page from './page.js';

/**
 * maps the parking site names used in the feature files to the
 * option values of the #parkingLot select on https://practice.expandtesting.com/webpark
 */
const PARKING_LOT_VALUES = {
    'Valet Parking': 'Valet',
    'Short-Term Parking': 'ShortTerm',
    'Long-Term Garage Parking': 'LongTermGarage',
    'Long-Term Surface Parking': 'LongTermSurface',
    'Economy Lot Parking': 'Economy'
};

const DURATION_UNITS_IN_MINUTES = {
    day: 1440,
    days: 1440,
    hour: 60,
    hours: 60,
    h: 60,
    minute: 1,
    minutes: 1,
    min: 1
};

// reference hour used as the entry time so entry/exit dates always satisfy
// the form's minDate:"today" constraint, regardless of when the test runs
const ENTRY_HOUR = 6;

/**
 * sub page containing specific selectors and methods for the Parking Cost Calculator page
 */
class WebParkPage extends Page {
    /**
     * define selectors using getter methods
     */
    get selectParkingLot () {
        return $('#parkingLot');
    }

    get inputEntryDate () {
        return $('#entryDate');
    }

    get inputEntryTime () {
        return $('#entryTime');
    }

    get inputExitDate () {
        return $('#exitDate');
    }

    get inputExitTime () {
        return $('#exitTime');
    }

    get btnCalculateCost () {
        return $('#calculateCost');
    }

    get resultValue () {
        return $('#resultValue');
    }

    get resultMessage () {
        return $('#resultMessage');
    }

    formatDate (date) {
        const year = date.getFullYear();
        const month = String(date.getMonth() + 1).padStart(2, '0');
        const day = String(date.getDate()).padStart(2, '0');
        return `${year}-${month}-${day}`;
    }

    formatTime (date) {
        const hours = String(date.getHours()).padStart(2, '0');
        const minutes = String(date.getMinutes()).padStart(2, '0');
        return `${hours}:${minutes}`;
    }

    /**
     * converts a duration expressed like "2 hours", "1 h 10 min" or "7 days"
     * into a total number of minutes
     */
    parseDurationInMinutes (duration) {
        const matches = duration.matchAll(/(\d+)\s*(days?|hours?|minutes?|min|h)\b/gi);
        let totalMinutes = 0;

        for (const match of matches) {
            const amount = Number(match[1]);
            const unit = match[2].toLowerCase();
            totalMinutes += amount * DURATION_UNITS_IN_MINUTES[unit];
        }

        return totalMinutes;
    }

    async selectParkingSite (site) {
        await this.selectParkingLot.selectByAttribute('value', PARKING_LOT_VALUES[site]);
    }

    /**
     * fills the entry/exit date and time fields so the stay matches the given duration
     */
    async setStayDuration (duration) {
        const durationInMinutes = this.parseDurationInMinutes(duration);

        const entryDateTime = new Date();
        entryDateTime.setHours(ENTRY_HOUR, 0, 0, 0);

        const exitDateTime = new Date(entryDateTime.getTime() + durationInMinutes * 60000);

        await this.inputEntryDate.setValue(this.formatDate(entryDateTime));
        await this.inputEntryTime.setValue(this.formatTime(entryDateTime));
        await this.inputExitDate.setValue(this.formatDate(exitDateTime));
        await this.inputExitTime.setValue(this.formatTime(exitDateTime));

        // close any lingering flatpickr calendar/time picker before submitting
        await browser.keys('Escape');
    }

    async calculateCost () {
        // clicked via JS: ads injected around the button can otherwise intercept the click
        await browser.execute((btn) => btn.click(), await this.btnCalculateCost);
        await this.resultValue.waitForDisplayed();
    }

    async getFee () {
        const feeText = await this.resultValue.getText();
        return feeText.replace('€', '').trim();
    }

    /**
     * overwrite specific options to adapt it to page object
     */
    open () {
        return super.open('webpark', 'https://practice.expandtesting.com');
    }
}

export default new WebParkPage();
