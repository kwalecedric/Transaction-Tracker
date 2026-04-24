// This is our data — in a real app, this would come from the bank's server
// For now we write it ourselves as a "fake" database
const transactions = [
  {
    id: "TXN-00134",
    to: "MTN Mobile Money",
    amount: "5,000 XAF",
    date: "24 Apr 2026 · 09:14",
    status: "success",
    note: "Airtime top-up"
  },
  {
    id: "TXN-00133",
    to: "Orange Money",
    amount: "12,500 XAF",
    date: "24 Apr 2026 · 08:52",
    status: "pending",
    note: "Awaiting network confirmation"
  },
  {
    id: "TXN-00132",
    to: "Jean-Paul Kamga",
    amount: "25,000 XAF",
    date: "23 Apr 2026 · 17:30",
    status: "failed",
    note: "Transaction debited — funds not received. Dispute raised."
  },
  {
    id: "TXN-00131",
    to: "Express Union",
    amount: "50,000 XAF",
    date: "23 Apr 2026 · 14:11",
    status: "success",
    note: "School fees payment"
  },
  {
    id: "TXN-00130",
    to: "Afriland Branch — Bastos",
    amount: "8,200 XAF",
    date: "22 Apr 2026 · 11:05",
    status: "pending",
    note: "Withdrawal request processing"
  },
  {
    id: "TXN-00129",
    to: "Mama Ngono Store",
    amount: "3,750 XAF",
    date: "21 Apr 2026 · 16:44",
    status: "success",
    note: "QR code merchant payment"
  }
];

// This function takes a status word and returns the right label
// "success" → "Successful", "pending" → "Pending", "failed" → "Failed"
function getStatusLabel(status) {
  if (status === "success") return "Successful";
  if (status === "pending") return "Pending";
  if (status === "failed") return "Failed";
}

// This function builds one transaction card as HTML text
// It receives one transaction object and returns the HTML for it
function buildCard(tx) {
  return `
    <div class="tx-card">
      <div class="tx-info">
        <p class="tx-name">${tx.to}</p>
        <p class="tx-meta">${tx.date} · ${tx.id}</p>
        <p class="tx-note">${tx.note}</p>
      </div>
      <div class="tx-right">
        <p class="tx-amount">${tx.amount}</p>
        <span class="badge ${tx.status}">${getStatusLabel(tx.status)}</span>
      </div>
    </div>
  `;
}

// This function filters and displays transactions
// "filter" is the word passed in — "all", "success", "pending", or "failed"
function filterTx(filter) {

  // Step 1 — decide which transactions to show
  let filtered;
  if (filter === "all") {
    filtered = transactions; // show everything
  } else {
    // only keep transactions whose status matches the filter
    filtered = transactions.filter(tx => tx.status === filter);
  }

  // Step 2 — build the HTML for all matching cards and put them on the page
  const list = document.getElementById("tx-list");
  list.innerHTML = filtered.map(tx => buildCard(tx)).join("");

  // Step 3 — update which filter button looks "active"
  const buttons = document.querySelectorAll(".filter-btn");
  buttons.forEach(btn => {
    // remove "active" from all buttons first
    btn.classList.remove("active");
    // add "active" back only to the button that was clicked
    if (btn.textContent.toLowerCase() === filter || 
        (filter === "all" && btn.textContent === "All")) {
      btn.classList.add("active");
    }
  });
}

// When the page first loads, show all transactions
filterTx("all");