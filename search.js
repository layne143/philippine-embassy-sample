(function () {
  // Supabase project (publishable key — safe for client-side use).
  const SUPABASE_URL = "https://ktrywlfeqerkmvnuhsxt.supabase.co";
  const SUPABASE_KEY = "sb_publishable_3JAsr_73BaNl-6ws0H6c_A_gIT9njcg";

  // Always-visible columns.
  const STATIC_COLUMNS = [
    ["first_name", "First Name"],
    ["last_name", "Last Name"],
  ];

  // Optional columns toggled by the checkboxes (order defines table order).
  const OPTIONAL_COLUMNS = {
    phone: "Phone Number",
    email: "Email",
    city: "City",
    industry: "Industry",
    company: "Company",
    position: "Position",
    affiliation_group: "Affiliation Group",
  };

  // All searchable columns (search looks at every column, even hidden ones).
  const SEARCHABLE = [
    "first_name",
    "last_name",
    ...Object.keys(OPTIONAL_COLUMNS),
  ];

  const searchInput = document.getElementById("search-input");
  const statusEl = document.getElementById("search-status");
  const container = document.getElementById("results-container");
  const checkboxes = Array.from(
    document.querySelectorAll('input[type="checkbox"][data-column]')
  );

  let allRows = [];

  function setStatus(message, kind) {
    statusEl.textContent = message;
    statusEl.className = "status" + (kind ? " " + kind : "");
  }

  function visibleColumns() {
    const columns = [...STATIC_COLUMNS];
    for (const box of checkboxes) {
      if (box.checked) {
        const key = box.dataset.column;
        columns.push([key, OPTIONAL_COLUMNS[key]]);
      }
    }
    return columns;
  }

  function filterRows() {
    const query = searchInput.value.trim().toLowerCase();
    if (!query) return allRows;
    const words = query.split(/\s+/);
    // Every word must match at least one column of the row.
    return allRows.filter(function (row) {
      return words.every(function (word) {
        return SEARCHABLE.some(function (column) {
          return (row[column] || "").toLowerCase().includes(word);
        });
      });
    });
  }

  function render() {
    const rows = filterRows();
    const columns = visibleColumns();
    container.innerHTML = "";

    if (!rows.length) {
      setStatus(
        allRows.length
          ? "No matching records found."
          : "No records in the directory yet."
      );
      return;
    }

    setStatus(rows.length + " record(s) found.", "ok");

    const table = document.createElement("table");
    table.className = "admin-table";
    const headRow = table.createTHead().insertRow();
    for (const [, label] of columns) {
      const th = document.createElement("th");
      th.textContent = label;
      headRow.appendChild(th);
    }
    const tbody = table.createTBody();
    for (const row of rows) {
      const tr = tbody.insertRow();
      for (const [key] of columns) {
        tr.insertCell().textContent = row[key] || "";
      }
    }
    container.appendChild(table);
  }

  async function load() {
    setStatus("Loading directory\u2026");
    try {
      const response = await fetch(
        SUPABASE_URL +
          "/rest/v1/embassy_submissions?select=*&order=created_at.desc",
        {
          headers: {
            apikey: SUPABASE_KEY,
            Authorization: "Bearer " + SUPABASE_KEY,
          },
        }
      );
      if (!response.ok) {
        setStatus("Could not load the directory. Please try again later.", "err");
        return;
      }
      allRows = await response.json();
      // Records with blank names come first.
      allRows.sort(function (a, b) {
        const aBlank = !(a.first_name || a.last_name);
        const bBlank = !(b.first_name || b.last_name);
        if (aBlank !== bBlank) return aBlank ? -1 : 1;
        return 0;
      });
      render();
    } catch (err) {
      setStatus("Could not reach the directory service.", "err");
    }
  }

  searchInput.addEventListener("input", render);
  for (const box of checkboxes) {
    box.addEventListener("change", render);
  }

  load();
})();
