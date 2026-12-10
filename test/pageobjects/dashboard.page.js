import Page from './caseWorkHomePage.js'

class DashboardPage extends Page {

    get timeSpanButton() {
        return $('[data-testid="quick-insights-time-period-menu"]')
    }

    get viewButton() {
        return $('[data-testid="quick-insights-view-filter-menu"]')
    }

    get thisMonthOption() {
        return $('[data-testid="quick-insights-time-period-menu-This Month-option"]')
    }

    get last3MonthsOption() {
        return $('[data-testid="quick-insights-time-period-menu-Last 3 Months-option"]')
    }

    get last6MonthsOption() {
        return $('[data-testid="quick-insights-time-period-menu-Last 6 Months-option"]')
    }

    get myTimeOption() {
        return $('[data-testid="quick-insights-view-filter-menu-My Time-option"]')
    }

    get allUsersTimeOption() {
        return $('[data-testid="quick-insights-view-filter-menu-All Users Time-option"]')
    }

    get menuOptions() {
        return $$('[role="option"]')
    }
    open() {
        return super.open('')
    }

    async waitForCard() {
        await this.timeSpanButton.waitForDisplayed()
    }
    async openTimeSpanMenu() {
        await this.timeSpanButton.click()
        await this.thisMonthOption.waitForDisplayed()
    }
    async closeMenu() {
        await browser.keys('Escape')
    }
async waitForTimeSpanLabel(text) {
   await browser.waitUntil(async () => {
    return (await this.timeSpanButton.getText()) === text
   })
}
async waitForViewLabel(text) {
    await browser.waitUntil(async () => {
        return (await this.viewButton.getText()) === text
    })
}
async openTimeSpanMenu() {
    await this.timeSpanButton.click()
    await this.thisMonthOption.waitForDisplayed()
}

async selectThisMonth() {
    await this.openTimeSpanMenu()
    await this.thisMonthOption.click()
    await this.waitForTimeSpanLabel('Time Span - This Month')
}

async selectLast3Months() {
    await this.openTimeSpanMenu()
    await this.last3MonthsOption.click()
    await this.waitForTimeSpanLabel('Time Span - Last 3 Months')
}

async selectLast6Months() {
    await this.openTimeSpanMenu()
    await this.last6MonthsOption.click()
    await this.waitForTimeSpanLabel('Time Span - Last 6 Months')
}
async openViewMenu() {
    await this.viewButton.click()
    await this.myTimeOption.waitForDisplayed()
}

async selectMyTime() {
    await this.openViewMenu()
    await this.myTimeOption.click()
    await this.waitForViewLabel('View - My Time')
}
async selectAllUsersTime() {
    await this.openViewMenu()
    await this.allUsersTimeOption.click()
    await this.waitForViewLabel('View - All Users Time')
} 
async getMenuOptionNames() {
    const names = []
    const options = await this.menuOptions
    for (const option of options) {
        const text = (await option.getText())
        const name = text.trim()
            names.push(name)
    }
    return names
}
}
export default new DashboardPage()


