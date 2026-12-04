import Page from './page.js'
class DashboardPage extends Page {
    

    get viewButton () {
        return $('[data-testid="quick-insights-view-button"]')
    }
    get openMenuOptions () {
        return $$('[role="option"]')
    }

    get timeSpanButton () {
    return $$('[role="option"]')
}   
    open () {
        return super.open('');
    }

    async waitForCard () {
        await this.timeSpanButton.waitForDisplayed()
    }
     
    async selectTimeSpan (option) {
        await $('this.timeSpanButton').click()
        await $(`[data-testid="quick-insights-time-period-menu-${option}-option"]`).click()
    }

    async selectView (option) {
        await browser.pause(500);
        await $(`[data-testid="quick-insights-view-menu-${option}-option"]`).click()
    }

    
    async getMenuOptions (menuButton) {
        await menuButton.click()
        await browser.pause(500)
        const options = []
        for (const option of await this.openMenuOptions) {
            options.push(await option.getText())
        }

        await browser.keys('Escape')
    }

    async getTimeSpanLabel () {
        return this.timeSpanButton.getText()
    }

    async getViewLabel () {
        return await this.viewButton.getText()
    }

async getChartMonths () {
const months = [];
    for (const label of await $$('svg text')) {
    const text = (await label.getText()).trim()
        if (/^[A-Z][a-z]{2} \d{4}$/.test(text)) { //
        months.push(text)
    }
    }
    return months
    }

async resetToDefaults () {
    await this.selectTimeSpan('Last 3 Months')
    await this.selectView('All Users Time')
}
}

export default new DashboardPage();
