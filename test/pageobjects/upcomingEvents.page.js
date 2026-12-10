import Page from './caseWorkHomePage.js'

class UpcomingEventsPage extends Page {
    get timeSpanButton() {
        return $('[data-testid="upcoming-events-filter-dropdown"]')
    }

    get within7DaysOption() {
        return $('[data-testid="upcoming-events-filter-dropdown-Within 7 days-option"]')
    }

    get within14DaysOption() {
        return $('[data-testid="upcoming-events-filter-dropdown-Within 14 days-option"]')
    }

    get within30DaysOption() {
        return $('[data-testid="upcoming-events-filter-dropdown-Within 30 days-option"]')
    }

    get within3MonthsOption() {
        return $('[data-testid="upcoming-events-filter-dropdown-Within 3 months-option"]')
    }

    open() {
        return super.open('')
    }

    async waitForCard() {
        await this.timeSpanButton.waitForDisplayed()
    }
}

export default new UpcomingEventsPage()
