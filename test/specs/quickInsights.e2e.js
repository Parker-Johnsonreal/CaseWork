import { expect } from '@wdio/globals'
import LoginPage from '../pageobjects/login.page.js'
import DashboardPage from '../pageobjects/dashboard.page.js'

before(async () => {
    await LoginPage.open()
    await LoginPage.login(process.env.CASEWORK_USERNAME, process.env.CASEWORK_PASSWORD)
})

beforeEach(async () => {
    await DashboardPage.open()
    await DashboardPage.waitForCard()
})

it('Show the default', async () => {
    await expect(DashboardPage.timeSpanButton).toHaveText('Time Span - Last 3 Months')
    await expect(DashboardPage.viewButton).toHaveText('View - All Users Time')
})

it('List the Time Span options', async () => {
    await DashboardPage.timeSpanButton.click()
    await expect(DashboardPage.thisMonthOption).toBeDisplayed()
    await expect(DashboardPage.last3MonthsOption).toBeDisplayed()
    await expect(DashboardPage.last6MonthsOption).toBeDisplayed()
    await browser.keys('Escape')
})

it('Select This Month', async () => {
    await DashboardPage.timeSpanButton.click()
    await DashboardPage.thisMonthOption.click()
    await expect(DashboardPage.timeSpanButton).toHaveText('Time Span - This Month')
})

it('Select Last 3 Months', async () => {
    await DashboardPage.timeSpanButton.click()
    await DashboardPage.thisMonthOption.click()
    await DashboardPage.timeSpanButton.click()
    await DashboardPage.last3MonthsOption.click()
    await expect(DashboardPage.timeSpanButton).toHaveText('Time Span - Last 3 Months')
    
})

it('Select Last 6 Months', async () => {
    await DashboardPage.timeSpanButton.click()
    await DashboardPage.thisMonthOption.click()
    await DashboardPage.timeSpanButton.click()
    await DashboardPage.last6MonthsOption.click()
    await expect(DashboardPage.timeSpanButton).toHaveText('Time Span - Last 6 Months')

})

    it('List the View options', async () => {
        await DashboardPage.viewButton.click()
        await  expect (DashboardPage.myTimeOption).toBeDisplayed()
        await expect (DashboardPage.allUsersTimeOption).toBeDisplayed()
        await browser.keys('Escape')
    })

    it('Select My Time', async () => {
        await DashboardPage.viewButton.click()
        await DashboardPage.myTimeOption.click()
        await expect(DashboardPage.viewButton).toHaveText('View - My Time')
    })


    
