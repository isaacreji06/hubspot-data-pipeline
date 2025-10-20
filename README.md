# 🧩 HubSpot Data Pipeline

This open-source project automates the process of **scraping data (e.g., from Kaggle)** and adding it as **contacts** to **HubSpot CRM** via the HubSpot API.

---

## 🚀 Features

* Fetches and processes data from online sources (like Kaggle)
* Stores data locally using **MySQL** and **Sequelize ORM**
* Automatically adds each record as a **contact** in HubSpot
* Uses **HubSpot Private App Access Token** (OAuth 2.0) for secure API access
* Logs each operation (success/failure) to the console

---

## 🛠️ Tech Stack

* **Node.js** + **TypeScript**
* **Axios** for HTTP requests
* **dotenv** for environment configuration
* **Playwright** for web scraping
* **Sequelize** ORM with **MySQL** for local data storage
* **HubSpot CRM API (v3)**

---

## 📦 Setup Instructions

### 1️⃣ Clone the repository

```bash
git clone https://github.com/<your-github-username>/hubspot-data-pipeline.git
cd hubspot-data-pipeline
```

---

### 2️⃣ Install dependencies

```bash
npm install
```

---

### 3️⃣ Configure your environment variables

Create a `.env` file in the project root:

```env
HUBSPOT_ACCESS_TOKEN=your_hubspot_private_app_token
```

> ⚠️ **Important Notes:**
>
> * You must create a **Private App** in your HubSpot account.
> * Go to **Settings → Integrations → Private Apps → Create Private App**
> * In the **Scopes** section, enable:
>
>   * `crm.objects.contacts.read`
>   * `crm.objects.contacts.write`
> * Save and copy your **Access Token** into the `.env` file.

---

### 4️⃣ Verify your `.env` is loaded correctly

(Optional sanity check)

Add the following line temporarily inside your `main.ts`:

```js
console.log(process.env.HUBSPOT_ACCESS_TOKEN);
```

Run:

```bash
npx ts-node src/main.ts
```

If it prints your token, environment variables are working.

---

### 5️⃣ Run the project

Start the pipeline:

```bash
npx ts-node src/main.ts
```

You’ll see logs like:

```
✅ Contact added to HubSpot: Mary
✅ Contact added to HubSpot: Anna
✅ Contact added to HubSpot: Emma
```

---

## 🧭 How to Verify in HubSpot

1. Visit [https://app.hubspot.com](https://app.hubspot.com)
2. Go to **Contacts → Contacts**
3. Search for the contact names your script added (e.g., “Mary”)
4. Click any contact to see their details (firstname, gender, etc.)

---

## 🧰 Troubleshooting

| Problem                       | Cause                    | Solution                                               |
| ----------------------------- | ------------------------ | ------------------------------------------------------ |
| `INVALID_AUTHENTICATION`      | Using an old API key     | Use **Private App Access Token**                       |
| `Cannot find module 'dotenv'` | Missing dependency       | Run `npm install dotenv`                               |
| `TypeScript errors`           | Module resolution issues | Ensure `"moduleResolution": "node"` in `tsconfig.json` |

---

## 📑 Example HubSpot API Function

```ts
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
```

---

## 💡 Future Improvements

* Add support for updating existing contacts
* Handle API rate limiting gracefully
* Extend to deals or companies objects

---
🌐 [HubSpot Developer Docs](https://developers.hubspot.com/docs/api/crm/contacts)
