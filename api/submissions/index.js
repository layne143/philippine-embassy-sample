const { TableClient } = require("@azure/data-tables");

const TABLE_NAME = "submissions";

module.exports = async function (context, req) {
  const connectionString = process.env.STORAGE_CONNECTION_STRING;
  if (!connectionString) {
    context.res = {
      status: 503,
      body: { error: "Storage is not configured yet. Set STORAGE_CONNECTION_STRING." },
    };
    return;
  }

  try {
    const client = TableClient.fromConnectionString(connectionString, TABLE_NAME);
    const rows = [];
    const iterator = client.listEntities({
      queryOptions: { filter: "PartitionKey eq 'submission'" },
    });
    for await (const entity of iterator) {
      rows.push({
        submittedUtc: entity.submittedUtc || "",
        name: entity.name || "",
        phone: entity.phone || "",
        email: entity.email || "",
        city: entity.city || "",
        industry: entity.industry || "",
        company: entity.company || "",
        position: entity.position || "",
        affiliationGroup: entity.affiliationGroup || "",
      });
    }
    rows.sort((a, b) => (a.submittedUtc < b.submittedUtc ? 1 : -1));
    context.res = { status: 200, body: rows };
  } catch (err) {
    if (err && err.statusCode === 404) {
      context.res = { status: 200, body: [] }; // table not created yet = no submissions
      return;
    }
    context.log.error("Failed to list submissions", err);
    context.res = {
      status: 500,
      body: { error: "Could not load submissions." },
    };
  }
};
