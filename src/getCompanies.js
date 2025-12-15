'use strict';

require("dotenv").config();
const fs = require("fs");
const { createBitrixClient } = require("./bitrixClient");

const client = createBitrixClient(process.env.BITRIX_WEBHOOK_BASE);

async function getCompanies(limit = 10000) {
  const all = [];
  let start = 0;
  const pageSize = 50;

  while (all.length < limit) {
    const data = await client.call("crm.company.list", {
      order: { ID: "ASC" },
      select: [
        "ID",
        "TITLE",
        "PHONE",
        "EMAIL",
        "WEB",
        "ADDRESS",
        "DATE_CREATE",
        "DATE_MODIFY",
      ],
      start,
    });

    const items = Array.isArray(data.result) ? data.result : [];
    all.push(...items);

    process.stdout.write(`Loaded: ${all.length}\r`);

    if (items.length < pageSize) break;
    start = typeof data.next === "number" ? data.next : start + pageSize;
  }

  console.log();
  return all.slice(0, limit);
}

(async () => {
  try {
    const limit = Number(process.argv[2] || 10000);
    const items = await getCompanies(limit);

    console.log("Total companies fetched:", items.length);
    console.log("First 10:", items.slice(0, 10));

    fs.mkdirSync("output", { recursive: true });
    fs.writeFileSync(
      "output/companies.json",
      JSON.stringify(items, null, 2),
      "utf-8"
    );
    
    console.log('Full data saved at path output/companies.json');
  } catch (e) {
    console.error("ERROR:", e.message || e);
    process.exit(1);
  }
})();
