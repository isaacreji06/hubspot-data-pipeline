import { kaggleScraper } from "./playwright/kaggleScraper.ts";
import { parseCSV } from "./utils/csvParser.ts";
import { dbConnect } from "./db/index.ts";
import { BabyName } from "./db/models/BabyName.ts";
import { sendToHubspot } from "./hubspot/hubspotService.ts";

(async () => {
  await dbConnect();

  const filePath = await kaggleScraper();
  const records = await parseCSV(filePath);

  await BabyName.sync({ force: true }); // creates table fresh

  for (const rec of records.slice(0, 20)) { // limit to 20 for testing
    await BabyName.create({ name: rec.Name, sex: rec.Sex });
    await sendToHubspot(rec.Name, rec.Sex);
  }

  console.log("✅ Data pipeline completed!");
})();
