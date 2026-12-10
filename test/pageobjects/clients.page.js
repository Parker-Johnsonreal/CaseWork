import Page from './caseWorkHomePage.js'

class ClientsPage extends Page {

    get headers() {
        return $$('[role="columnheader"]')
    }
    
    get nameHeader() {
        return this.headers[0]
    }
    get addressHeader() {
        return this.headers[1]
    }
    get activeCaseCountHeader() {
        return this.headers[2]
    }
    get nameHeaderButton() {
        return this.nameHeader.$('[role="button"]')
    }
    get addressHeaderButton() {
        return this.addressHeader.$('[role="button"]')
    }
    get activeCaseCountHeaderButton() {
        return this.activeCaseCountHeader.$('[role="button"]')
    }
    get nameCells() {
        return $$('[role="gridcell"] span[title]')
    }
    get addressCells() {
        return $$('[role="row"] > [role="gridcell"]:nth-child(3)')
    }
    get activeCaseCountCells() {
        return $$('[role="row"] > [role="gridcell"]:nth-child(4)')
    }

    open() {
        return super.open('account/clientsParties')
    }

    async waitForRows() {
        await this.nameCells[0].waitForDisplayed()
    }

    async getNames() {
    const names = []
        for (const cell of await this.nameCells) {
            const name = await cell.getAttribute('title')
            names.push(name)
        }
        return names
    }

    async getStreetFromCell(cell) {
    const allText = await cell.getProperty('innerText')
    const lines = allText.split('\n')
    const firstLine = lines[0]
    const street = firstLine.trim()
    return street
    }

    async getStreets() {
    const streets = []
    const cells = await this.addressCells
        for (const cell of cells) {

    const street = await this.getStreetFromCell(cell)
    const hasStreet = street !== ''
        if (hasStreet) {
                streets.push(street)
            }
        }
        return streets
    }

    async getActiveCaseCounts() {
    const counts = []
        for (const cell of await this.activeCaseCountCells) {

        const countText = await cell.getText()
        const count = Number(countText)
            counts.push(count)
        }
        return counts
    }

}

export default new ClientsPage()
