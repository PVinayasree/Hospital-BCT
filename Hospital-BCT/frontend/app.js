let web3;
let contract;
let account;

const contractAddress = "0x343FC5Dc7ae5F91796d1b6427F56C56841Abd751";

const contractABI = [
  {
    "inputs": [
      { "internalType": "string", "name": "pid", "type": "string" },
      { "internalType": "string", "name": "hashValue", "type": "string" },
      { "internalType": "string", "name": "dept", "type": "string" }
    ],
    "name": "addRecord",
    "outputs": [],
    "stateMutability": "nonpayable",
    "type": "function"
  },
  {
    "inputs": [
      { "internalType": "string", "name": "pid", "type": "string" }
    ],
    "name": "getRecordCount",
    "outputs": [
      { "internalType": "uint256", "name": "", "type": "uint256" }
    ],
    "stateMutability": "view",
    "type": "function"
  },
  {
    "inputs": [
      { "internalType": "string", "name": "pid", "type": "string" },
      { "internalType": "uint256", "name": "index", "type": "uint256" }
    ],
    "name": "getRecord",
    "outputs": [
      { "internalType": "string", "name": "", "type": "string" },
      { "internalType": "uint256", "name": "", "type": "uint256" },
      { "internalType": "string", "name": "", "type": "string" }
    ],
    "stateMutability": "view",
    "type": "function"
  }
];

// CONNECT METAMASK
async function connect() {
  if (window.ethereum) {
    web3 = new Web3(window.ethereum);
    const accounts = await ethereum.request({ method: "eth_requestAccounts" });
    account = accounts[0];
    document.getElementById("wallet").innerText = account;

    contract = new web3.eth.Contract(contractABI, contractAddress);
    alert("Connected to Blockchain");

  } else {
    alert("Please install MetaMask");
  }
}

// ADD RECORD
async function addRecord(dept) {
  const pid = document.getElementById("pid").value;
  const hash = "DATA_" + Date.now();

  await contract.methods.addRecord(pid, hash, dept)
    .send({ from: account });

  loadRecords();
}

// BUTTON FUNCTIONS
function admit() { addRecord("ADMISSION"); }
function icu() { addRecord("ICU"); }
function emergency() { addRecord("EMERGENCY"); }
function lab() { addRecord("LAB"); }
function pharmacy() { addRecord("PHARMACY"); }

// FETCH RECORDS AUTOMATICALLY
async function loadRecords() {
  const pid = document.getElementById("pid").value;
  const count = await contract.methods.getRecordCount(pid).call();

  const timeline = document.getElementById("timeline");
  timeline.innerHTML = "";

  for (let i = 0; i < count; i++) {
    const record = await contract.methods.getRecord(pid, i).call();

    const div = document.createElement("div");
    div.innerHTML = `
      <b>${record[2]}</b><br>
      Hash: ${record[0]}<br>
      Time: ${new Date(record[1] * 1000).toLocaleString()}
      <hr>
    `;
    timeline.appendChild(div);
  }
}
