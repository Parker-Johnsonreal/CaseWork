import { expect } from '@wdio/globals'
import LoginPage from '../pageobjects/login.page.js'
import ClientsPage from '../pageobjects/clients.page.js'

    before(async () => {
        await LoginPage.open()
        await LoginPage.login(process.env.CASEWORK_USERNAME, process.env.CASEWORK_PASSWORD)
    })

    beforeEach(async () => {
        await ClientsPage.open()
        await ClientsPage.waitForRows()
    })
        it('Name A to Z', async () => {
            await ClientsPage.nameHeaderButton.click()
            await expect(ClientsPage.nameHeader).toHaveAttribute('aria-sort', 'ascending')

            const names = await ClientsPage.getNames()
            expect(names).toEqual(alphabetical(names))
        })

        it('Name Z to A', async () => {
              await ClientsPage.nameHeaderButton.click()
            await expect(ClientsPage.nameHeader).toHaveAttribute('aria-sort', 'ascending')
            await ClientsPage.nameHeaderButton.click()
            await expect(ClientsPage.nameHeader).toHaveAttribute('aria-sort', 'descending')

            const names = await ClientsPage.getNames()
            expect(names).toEqual(alphabetical(names).reverse())
        })

        it('Address A to Z', async () => {
            await ClientsPage.addressHeaderButton.click()
            await expect(ClientsPage.addressHeader).toHaveAttribute('aria-sort', 'ascending')

            const streets = await ClientsPage.getStreets()
            expect(streets).toEqual(alphabetical(streets))
        })

        it('Address Z to A', async () => {
            await ClientsPage.addressHeaderButton.click()
            await expect(ClientsPage.addressHeader).toHaveAttribute('aria-sort', 'ascending')
            await ClientsPage.addressHeaderButton.click()
            await expect(ClientsPage.addressHeader).toHaveAttribute('aria-sort', 'descending')

            const streets = await ClientsPage.getStreets()
            expect(streets).toEqual(alphabetical(streets).reverse())
        })

        it('Case count low to high', async () => {
            await ClientsPage.activeCaseCountHeaderButton.click()
            await expect(ClientsPage.activeCaseCountHeader).toHaveAttribute('aria-sort', 'ascending')

            const counts = await ClientsPage.getActiveCaseCounts()
            expect(counts).toEqual(lowestToHighest(counts))
        })

        it('Case count high to low', async () => {
            await ClientsPage.activeCaseCountHeaderButton.click()
            await expect(ClientsPage.activeCaseCountHeader).toHaveAttribute('aria-sort', 'ascending')
            await ClientsPage.activeCaseCountHeaderButton.click()
            await expect(ClientsPage.activeCaseCountHeader).toHaveAttribute('aria-sort', 'descending')

            const counts = await ClientsPage.getActiveCaseCounts()
            expect(counts).toEqual(lowestToHighest(counts).reverse())
        })
