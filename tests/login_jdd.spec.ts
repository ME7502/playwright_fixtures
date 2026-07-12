import { test, expect } from "@playwright/test";
import { loginpom } from "../pages/loginpom.page";
import fs from "fs"; //file system pour lire le fichier csv
import { parse } from "csv-parse/sync"; //importer un parseur qui convert le fichier csv en objet javascript
import path from "path"; //pour reconnaitre le chemin du fichier jdd

//lire fichier csv
let lp: loginpom;

const users = parse(fs.readFileSync(path.join(__dirname, "data/jdd.csv")), {
  columns: true,
  skip_empty_lines: true,
});

test("Login with JDD", async ({ page }) => {
  lp = new loginpom(page);
  for (const user of users!) {
    await page.goto("https://www.saucedemo.com/");
    await lp.connexionValide(user!.username, user!.password);
    if (user!.result === "success") {
      await expect(page).toHaveURL("https://www.saucedemo.com/inventory.html");
    } else {
      await expect(lp.msgError()).toBeVisible();
    }
  }
});
