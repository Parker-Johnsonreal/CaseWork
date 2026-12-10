import Page from './caseWorkHomePage.js';
class LoginPage extends Page {
    get inputUsername () {
        return $('[data-testid="login-username"]')          
    }

    get inputPassword () {
        return $('[data-testid="login-password"]')
    }

    get btnLogin () {
        return $('[data-testid="login-submit"]')            
    }

    async login (username, password) {
        await this.inputUsername.waitForDisplayed()
        await this.inputUsername.setValue(username)
        await this.inputPassword.setValue(password)
        await this.btnLogin.click();
        await $('[data-testid="vert-nav-clients-parties"]').waitForDisplayed({ timeout: 60000 })
    }

    open () {
        return super.open('')
    }
}

export default new LoginPage()
