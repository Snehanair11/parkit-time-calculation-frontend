const slotId = "A1";
const startEl = document.getElementById("startTime");
const statusEl = document.getElementById("status");
const stopBtn = document.getElementById("stopBtn");
const payBtn = document.getElementById("payBtn");
const timeEl = document.getElementById("time");
const feeEl = document.getElementById("fee");

const sessionPage = document.getElementById("session-page");
const paymentPage = document.getElementById("payment-page");
const successPage = document.getElementById("success-page");

// Fetch latest slot info
async function fetchSlot() {
  try {
    const res = await fetch(`/api/slot/${slotId}`);
    const data = await res.json();

    if (data.success) {
      startEl.textContent = new Date(data.entry_time).toLocaleString("en-IN", {
        year: "numeric",
        month: "short",
        day: "2-digit",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit"
      });
      statusEl.textContent = data.status === "occupied" ? "Vehicle Parked" :
                               data.status === "payment_pending" ? "Payment Pending" :
                               "Slot Empty";
    }
  } catch (err) {
    console.error(err);
  }
}

// Stop parking
stopBtn.addEventListener("click", async () => {
  const res = await fetch("/api/stop-parking", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ slot_id: slotId })
  });
  const data = await res.json();
  if (data.success) {
    sessionPage.classList.remove("active");
    paymentPage.classList.add("active");
    timeEl.textContent = `${data.minutes} min`;
    feeEl.textContent = data.fee;
  }
});

// Pay now
payBtn.addEventListener("click", async () => {
  const res = await fetch("/api/pay", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ slot_id: slotId })
  });
  const data = await res.json();
  if (data.success) {
    paymentPage.classList.remove("active");
    successPage.classList.add("active");
  }
});

// Auto-refresh every 2 sec
setInterval(fetchSlot, 2000);
