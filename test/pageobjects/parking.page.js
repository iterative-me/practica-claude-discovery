import { $, browser } from '@wdio/globals'
import Page from './page.js';

const PARKING_LOT_VALUES = {
    'Valet Parking': 'Valet',
    'Short-Term Parking': 'ShortTerm',
    'Long-Term Garage': 'LongTermGarage',
    'Long-Term Garage Parking': 'LongTermGarage',
    'Long-Term Surface': 'LongTermSurface',
    'Long-Term Surface Parking': 'LongTermSurface',
    'Economy Lot': 'Economy',
    'Economy Parking': 'Economy'
};

/**
 * sub page containing specific selectors and methods for the
 * Parking Cost Calculator page (https://practice.expandtesting.com/webpark)
 */
class ParkingPage extends Page {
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

    get resultFee () {
        return $('#resultValue');
    }

    get resultDuration () {
        return $('#resultMessage');
    }

    /**
     * a method to encapsulate automation code to interact with the page
     */
    async chooseParkingLot (lotName) {
        const value = PARKING_LOT_VALUES[lotName];
        await this.selectParkingLot.selectByAttribute('value', value);
    }

    async setEntryDateTime (date, time) {
        await this.fillDateTimeField(this.inputEntryDate, date);
        await this.fillDateTimeField(this.inputEntryTime, time);
    }

    async setExitDateTime (date, time) {
        await this.fillDateTimeField(this.inputExitDate, date);
        await this.fillDateTimeField(this.inputExitTime, time);
    }

    // the entry/exit fields are flatpickr inputs whose change handler resets
    // the other date field whenever it sees an intermediate (cleared) value -
    // typing character by character via setValue() triggers that reset, so the
    // value is set directly on the input and the input/change events are fired once
    async fillDateTimeField (field, value) {
        await browser.execute((el, val) => {
            const nativeSetter = Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, 'value').set;
            nativeSetter.call(el, val);
            el.dispatchEvent(new Event('input', { bubbles: true }));
            el.dispatchEvent(new Event('change', { bubbles: true }));
        }, await field, value);
    }

    async calculateCost () {
        // clicked via JS: an ad iframe on the page can overlap the button and intercept a native click
        await browser.execute((button) => button.click(), await this.btnCalculateCost);
    }

    async getFee () {
        return this.resultFee.getText();
    }

    /**
     * overwrite specific options to adapt it to page object
     * the site under test is a different host than the shared Page.open default
     */
    async open () {
        await browser.url('https://practice.expandtesting.com/webpark');
        // pageLoadStrategy is 'eager' (the page's ad iframes can hang a 'normal' load
        // for a long time) - the page's own init script runs on window.load and resets
        // the parking lot select, so wait for it here rather than racing chooseParkingLot()
        // against it; give up after 15s and continue if the ads never really finish
        await browser.waitUntil(
            async () => (await browser.execute(() => document.readyState)) === 'complete',
            { timeout: 15000, interval: 200 }
        ).catch(() => {});
    }
}

export default new ParkingPage();
