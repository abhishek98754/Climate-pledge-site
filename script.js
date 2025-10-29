let pledges = []; // store pledges locally
let pledgeId = 1;

function scrollToForm() {
  document.getElementById("pledgeForm").scrollIntoView({ behavior: "smooth" });
}

document.getElementById("form").addEventListener("submit", function (e) {
  e.preventDefault();

  const name = document.getElementById("name").value;
  const email = document.getElementById("email").value;
  const mobile = document.getElementById("mobile").value;
  const state = document.getElementById("state").value;
  const profile = document.getElementById("profile").value;

  const commitments = Array.from(
    document.querySelectorAll(".commitments input:checked")
  ).map((c) => c.value);

  const pledge = {
    id: "P" + String(pledgeId).padStart(4, "0"),
    name,
    email,
    mobile,
    state,
    profile,
    commitments,
    date: new Date().toLocaleDateString(),
  };

  pledges.push(pledge);
  pledgeId++;

  updateKPIs();
  addToPledgeWall(pledge);
  showCertificate(pledge);
  this.reset();
});

function updateKPIs() {
  document.getElementById("pledgeCount").textContent = pledges.length;
  document.getElementById("studentsCount").textContent = pledges.filter(
    (p) => p.profile === "Student"
  ).length;
  document.getElementById("professionalsCount").textContent = pledges.filter(
    (p) => p.profile === "Working Professional"
  ).length;
}

function addToPledgeWall(pledge) {
  const table = document.getElementById("pledgeTable");
  const row = table.insertRow();
  row.insertCell(0).textContent = pledge.id;
  row.insertCell(1).textContent = pledge.name;
  row.insertCell(2).textContent = pledge.date;
  row.insertCell(3).textContent = pledge.state;
  row.insertCell(4).textContent = pledge.profile;
  row.insertCell(5).textContent = "❤️".repeat(pledge.commitments.length);
}

function showCertificate(pledge) {
  document.getElementById("certificate").style.display = "block";
  document.getElementById("certName").textContent = pledge.name;
  document.getElementById("certHearts").textContent = "❤️".repeat(
    pledge.commitments.length
  );
}

function downloadCert() {
  alert("You can take a screenshot of your certificate!");
}
