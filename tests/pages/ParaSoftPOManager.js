const {HomePage} = require ('./HomePage')
const {RegistrationPage} = require ('./RegistrationPage')
const {LandingPage} = require('./LandingPage')
const {AboutUsPage} = require('./AboutUsPage')
const {ContactPage} = require('./ContactPage')
const {OpenNewAccountPage} = require('./OpenNewAccountPage')
const {AccountsOverviewPage} = require('./AccountsOverviewPage')
const {TransferFundsPage} = require('./TransferFundsPage')
const {BillPayPage} = require('./BillPayPage');

class ParaSoftPOManager {

    constructor(page,dataStore) {
        this.page = page;
        this.dataStore = dataStore;
        this.homePage = new HomePage(this.page,this.dataStore);
        this.registrationPage = new RegistrationPage(this.page,this.dataStore);
        this.landingPage = new LandingPage(this.page,this.dataStore);
        this.aboutUsPage = new AboutUsPage(this.page,this.dataStore);
        this.contactPage = new ContactPage(this.page,this.dataStore);
        this.openNewAccountPage= new OpenNewAccountPage(this.page,this.dataStore);
        this.accountsOverviewPage = new AccountsOverviewPage(this.page,this.dataStore);
        this.transferFundsPage = new TransferFundsPage(this.page,this.dataStore);
        this.billPayPage = new BillPayPage(this.page,this.dataStore);
    }

}
module.exports = ParaSoftPOManager