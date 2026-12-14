import { chromium } from "@playwright/test";
import { CustomWorld } from "./CustomWorld";
import { POManager } from "../pageobjects/POManager";
import { After, Before } from "@cucumber/cucumber";

Before(async function (this:CustomWorld) {   
    this.brower = await chromium.launch({
        headless: false
    });

    this.page = await this.brower.newPage();

    //Create POManger only once
    this.poManger = new POManager(this.page);
});

After(async function (this:CustomWorld) {
    await this.brower?.close();
})