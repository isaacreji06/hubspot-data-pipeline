import axios from "axios";
import dotenv from "dotenv";
dotenv.config();

const hubspotUrl = "https://api.hubapi.com/crm/v3/objects/contacts";

export async function sendToHubspot(name: string, sex: string) {
  try {
    const res = await axios.post(
      hubspotUrl,
      {
        properties: {
          firstname: name,
          sex
        },
      },
      {
        headers: {
          Authorization: `Bearer ${process.env.HUBSPOT_ACCESS_TOKEN}`,
          "Content-Type": "application/json",
        },
      }
    );

    console.log(`✅ Contact added to HubSpot: ${name} (ID: ${res.data.id})`);
  } catch (err: any) {
    console.error(
      `❌ Error adding ${name} to HubSpot:`,
      err.response?.data || err.message
    );
  }
}
