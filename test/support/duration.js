/**
 * Helpers to translate the "duration" and "fee" strings used in the
 * parking feature files into values the Parking Cost Calculator page
 * (entry/exit date & time inputs, resulting fee text) can work with.
 */

export function parseDurationToMinutes (durationText) {
    const clean = durationText.replace(/\(.*?\)/g, '').trim();
    let totalMinutes = 0;

    const dayMatch = clean.match(/(\d+)\s*days?/i);
    if (dayMatch) {
        totalMinutes += parseInt(dayMatch[1], 10) * 24 * 60;
    }

    const hourMatch = clean.match(/(\d+)\s*(?:hours?|h)\b/i);
    if (hourMatch) {
        totalMinutes += parseInt(hourMatch[1], 10) * 60;
    }

    const minuteMatch = clean.match(/(\d+)\s*(?:minutes?|min)\b/i);
    if (minuteMatch) {
        totalMinutes += parseInt(minuteMatch[1], 10);
    }

    return totalMinutes;
}

export function addMinutes (date, minutes) {
    return new Date(date.getTime() + minutes * 60000);
}

function pad (value) {
    return String(value).padStart(2, '0');
}

export function formatDate (date) {
    return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
}

export function formatTime (date) {
    return `${pad(date.getHours())}:${pad(date.getMinutes())}`;
}

export function parseExpectedFee (feeText) {
    const match = feeText.match(/(\d+[.,]\d+)/);
    return match ? parseFloat(match[1].replace(',', '.')) : NaN;
}
