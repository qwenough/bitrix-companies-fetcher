# Bitrix24 Companies Fetcher

A script for fetching company list from Bitrix24 CRM via REST API (webhook).

## 📋 Description

This project allows you to:
- Connect to Bitrix24 CRM via webhook
- Fetch company list with pagination
- Save data to a JSON file

## 🛠 Requirements

- Node.js >= 14.x
- npm or yarn
- Access to Bitrix24 with configured webhook

## 📦 Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd <project-folder>
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file in the project root:
```env
BITRIX_WEBHOOK_BASE=https://your-domain.bitrix24.by/rest/1/your-webhook-token/
PORT=3000
```

## 🚀 Usage

### Fetching Companies

Run the script to fetch companies (default limit is 10,000):
```bash
node getCompanies.js
```

Or specify a custom limit:
```bash
node getCompanies.js 500
```

Results will be saved to `output/companies.json`.

### Company Fields Retrieved

| Field | Description |
|-------|-------------|
| `ID` | Company identifier |
| `TITLE` | Company name |
| `PHONE` | Phone number |
| `EMAIL` | Email address |
| `WEB` | Website |
| `ADDRESS` | Address |
| `DATE_CREATE` | Creation date |
| `DATE_MODIFY` | Last modified date |

## 📁 Project Structure

```
├── bitrixClient.js     # Bitrix24 API client
├── getCompanies.js     # Company fetching script
├── .env                # Environment variables (not in git)
├── .gitignore          # Ignored files
├── output/             # Output folder
│   └── companies.json  # Exported companies
└── README.md           # Documentation
```

## 🔧 API Client

The `bitrixClient.js` module provides a universal client for working with the Bitrix24 REST API:

```javascript
const { createBitrixClient } = require('./bitrixClient');

const client = createBitrixClient(process.env.BITRIX_WEBHOOK_BASE);

// Call any Bitrix24 REST API method
const result = await client.call('crm.company.list', {
  order: { ID: 'ASC' },
  select: ['ID', 'TITLE'],
  start: 0
});
```

### Available Bitrix24 Methods

- `crm.company.list` — list of companies
- `crm.company.get` — get company by ID
- `crm.contact.list` — list of contacts
- `crm.deal.list` — list of deals
- [Full API Documentation](https://dev.1c-bitrix.ru/rest_help/)

## ⚠️ Limitations

- Bitrix24 has a limit of **2 requests per second** for webhooks
- Maximum of **50 records** per request
- Request timeout: **60 seconds**

## 🔒 Security

> ⚠️ **Important!** Never commit the `.env` file with real tokens to the repository.

The webhook token provides full access to CRM. Keep it secure.

## 👤 Author

Maxim Strelskij