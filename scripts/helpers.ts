import { Locator, Page } from '@playwright/test';

// Helper function to convert a number to a two digit string, padding with a leading zero if necessary
function toTwoDigitString(value: number): string {
    return value.toString().padStart(2, '0');
}

// Converts a Date object into day, month and year segments in UK format (dd/mm/yyyy)
function getUkDateSegments(date: Date) {
    const day = toTwoDigitString(date.getDate());
    const month = toTwoDigitString(date.getMonth() + 1);
    const year = date.getFullYear().toString();

    return { day, month, year };
}

// Formats a Date object as a UK date string (dd/mm/yyyy)
export function getUkDateString(date: Date = new Date()): string {
    const { day, month, year } = getUkDateSegments(date);

    return `${day}/${month}/${year}`;
}

// Get tomorrows date as a UK formatted string (dd/mm/yyyy)
export function getTomorrowsUkDateString(): string {
    const tomorrowsDate = new Date();
    tomorrowsDate.setDate(tomorrowsDate.getDate() + 1);

    return getUkDateString(tomorrowsDate);
}


// Enters a date into segmented inputs where dd, mm and yyyy are selected in sequence
export async function enterUkDateInSegmentedInput(input: Locator, date: Date = new Date()) {
    const { day, month, year } = getUkDateSegments(date);

    await input.click();
    await input.type(day);
    await input.type(month);
    await input.type(year);
}

// Get a specific book row from the table using a 1 based row number
export function getBookRow(page: Page, row: number): Locator {
    if (!Number.isInteger(row) || row < 1) {
        throw new Error('Invalid row number. Row number should be 1 or greater.');
    }

    return page.locator('tbody tr').nth(row - 1);
}
