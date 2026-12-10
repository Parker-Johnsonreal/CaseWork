import { expect } from '@wdio/globals'
import LoginPage from '../pageobjects/login.page.js'
import UpcomingEventsPage from '../pageobjects/upcomingEvents.page.js'

before(async () => {
    await LoginPage.open()
    await LoginPage.login(process.env.CASEWORK_USERNAME, process.env.CASEWORK_PASSWORD)
})

beforeEach(async () => {
    await UpcomingEventsPage.open()
    await UpcomingEventsPage.waitForCard()
})

it('Shows default option', async () => {
    await expect(UpcomingEventsPage.timeSpanButton).toHaveText('Time Span - Within 3 months')
})

it('List all the Time Span options', async () => {
    await UpcomingEventsPage.timeSpanButton.click()
    await expect(within7DaysOption).toBeDisplayed()
    await expect(within14DaysOption).toBeDisplayed()
    await expect(within30DaysOption).toBeDisplayed()
    await expect(within3MonthsOption).toBeDisplayed()
})

