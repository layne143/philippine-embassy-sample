const { TableClient } = require("@azure/data-tables");
const { randomUUID } = require("crypto");

const TABLE_NAME = "submissions";
const FIELDS = [
  "name",
  "phone",
  "email",
  "city",
  "industry",
  "company",
  "position",
  "affiliationGroup",
];
const MAX_LENGTH = 500;

module.exports = async function (context, req) {
  const connectionString = process.env.STORAGE_CONNECTION_STRING;
  if (!connectionString) {
    context.res = {
      status: 503,
      body: { error: "Storage is not configured yet. Set STORAGE_CONNECTION_STRING." },
    };
    return;
  }

  const body = req.body || {};
  const entity = {
    partitionKey: "submission",
    rowKey: `${Date.now()}-${randomUUID()}`,
    submittedUtc: new Date().toISOString(),
  };

  let hasValue = false;
  for (const field of FIELDS) {
    const value =
      typeof body[field] === "string" ? body[field].trim().slice(0, MAX_LENGTH) : "";
    if (value) hasValue = true;
    entity[field] = value;
  }

  if (!hasValue) {
    context.res = {
      status: 400,
      body: { error: "Please fill in at least one field." },
    };
    return;
  }

  try {
    const client = TableClient.fromConnectionString(connectionString, TABLE_NAME);
    await client.createTable(); // no-op if it already exists
    await client.createEntity(entity);
    context.res = { status: 201, body: { ok: true } };
  } catch (err) {
    context.log.error("Failed to save submission", err);
    context.res = {
      status: 500,
      body: { error: "Could not save your submission. Please try again later." },
    };
  }
};
