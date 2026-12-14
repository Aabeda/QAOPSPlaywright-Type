import { World, IWorldOptions, setWorldConstructor } from '@cucumber/cucumber';
import { Browser, Page } from '@playwright/test';
import { POManager } from '../pageobjects/POManager';

export class CustomWorld extends World {
    brower! : Browser;
    page! : Page;
    poManger! : POManager;
    orderId: String = "";

    constructor(options: IWorldOptions) {
        super(options)

    }

}
setWorldConstructor(CustomWorld);