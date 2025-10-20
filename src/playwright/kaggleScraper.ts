import {chromium} from 'playwright';
import path from 'path';
import fs from 'fs';
import dotenv from 'dotenv'
import { fileURLToPath } from 'url';
import admZip from 'adm-zip';
dotenv.config();
export async function kaggleScraper(){
    const __filename = fileURLToPath(import.meta.url);
    const __dirname = path.dirname(__filename);
    const DownloadPath=path.join(__dirname,'../../downloads');
    if (!fs.existsSync(DownloadPath)) {
        fs.mkdirSync(DownloadPath);
    }
    const browser=await chromium.launch({headless:true})
    const context=await browser.newContext({acceptDownloads:true});
    const page=await context.newPage();
    await page.goto("https://www.kaggle.com/account/login?phase=startSignInTab&returnUrl=%2F")
    const title=await page.title();
    console.log(title)
    await page.getByRole('button',{name:'Sign in with Email'}).click()
    await page.fill('input[name="email"]',process.env.KAGGLE_EMAIL!)
    await page.fill('input[name="password"]',process.env.KAGGLE_PASSWORD!)
    await page.click('button[type="submit"]')
    await page.getByRole('link', { name: 'Datasets',exact:true }).click();
    await page.fill('input[placeholder="Search datasets"]', 'Baby Names by Year');
    await page.getByRole('link',{name:'Baby Names by Year'}).click();
    const [download] = await Promise.all([
        page.waitForEvent("download"),
        page.getByLabel('Download').click()
    ]);
    const suggestedFileName = download.suggestedFilename();
    const filePath = path.join(DownloadPath, suggestedFileName);
    await download.saveAs(filePath);
    const zip = new admZip(filePath);
    zip.extractAllTo(DownloadPath, true);
    await page.waitForTimeout(15000);
    await browser.close();
    const files = fs.readdirSync(DownloadPath);
    const csvFile = files.find(f => f.endsWith(".csv"));
    const csvPath = path.join(DownloadPath, csvFile);

    console.log("Kaggle Scraping Completed");
    return csvPath;
}
kaggleScraper();