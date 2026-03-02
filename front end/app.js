let contract;
let account;

const contractAddress = ' 0xE97221C57DE416EC79681Af0648be80c24925Ed2';
// Update ABI after recompiling your contract!
const abi =[
  {
    "inputs": [],
    "stateMutability": "nonpayable",
    "type": "constructor"
  },
  {
    "anonymous": false,
    "inputs": [
      {
        "indexed": true,
        "internalType": "address",
        "name": "user",
        "type": "address"
      }
    ],
    "name": "UserRegistered",
    "type": "event"
  },
  {
    "anonymous": false,
    "inputs": [
      {
        "indexed": true,
        "internalType": "address",
        "name": "user",
        "type": "address"
      }
    ],
    "name": "UserVerified",
    "type": "event"
  },
  {
    "inputs": [],
    "name": "admin",
    "outputs": [
      {
        "internalType": "address",
        "name": "",
        "type": "address"
      }
    ],
    "stateMutability": "view",
    "type": "function",
    "constant": true
  },
  {
    "inputs": [
      {
        "internalType": "address",
        "name": "",
        "type": "address"
      }
    ],
    "name": "users",
    "outputs": [
      { "internalType": "string", "name": "firstName", "type": "string" },
      { "internalType": "string", "name": "lastName", "type": "string" },
      { "internalType": "string", "name": "email", "type": "string" },
      { "internalType": "string", "name": "dob", "type": "string" },
      { "internalType": "string", "name": "addressDetail", "type": "string" },
      { "internalType": "string", "name": "city", "type": "string" },
      { "internalType": "string", "name": "pincode", "type": "string" },
      { "internalType": "string", "name": "aadhar", "type": "string" },
      { "internalType": "string", "name": "idType", "type": "string" },
      { "internalType": "string", "name": "idNumber", "type": "string" },
      { "internalType": "bool", "name": "isVerified", "type": "bool" }
    ],
    "stateMutability": "view",
    "type": "function",
    "constant": true
  },
  {
    "inputs": [
      { "internalType": "string", "name": "_firstName", "type": "string" },
      { "internalType": "string", "name": "_lastName", "type": "string" },
      { "internalType": "string", "name": "_email", "type": "string" },
      { "internalType": "string", "name": "_dob", "type": "string" },
      { "internalType": "string", "name": "_addressDetail", "type": "string" },
      { "internalType": "string", "name": "_city", "type": "string" },
      { "internalType": "string", "name": "_pincode", "type": "string" },
      { "internalType": "string", "name": "_aadhar", "type": "string" },
      { "internalType": "string", "name": "_idType", "type": "string" },
      { "internalType": "string", "name": "_idNumber", "type": "string" }
    ],
    "name": "registerUser",
    "outputs": [],
    "stateMutability": "nonpayable",
    "type": "function"
  },
  {
    "inputs": [
      { "internalType": "address", "name": "_user", "type": "address" }
    ],
    "name": "verifyUser",
    "outputs": [],
    "stateMutability": "nonpayable",
    "type": "function"
  },
  {
    "inputs": [
      { "internalType": "address", "name": "_user", "type": "address" }
    ],
    "name": "getUser",
    "outputs": [
      { "internalType": "string", "name": "", "type": "string" },
      { "internalType": "string", "name": "", "type": "string" },
      { "internalType": "string", "name": "", "type": "string" },
      { "internalType": "string", "name": "", "type": "string" },
      { "internalType": "string", "name": "", "type": "string" },
      { "internalType": "string", "name": "", "type": "string" },
      { "internalType": "string", "name": "", "type": "string" },
      { "internalType": "string", "name": "", "type": "string" },
      { "internalType": "string", "name": "", "type": "string" },
      { "internalType": "string", "name": "", "type": "string" },
      { "internalType": "bool", "name": "", "type": "bool" }
    ],
    "stateMutability": "view",
    "type": "function",
    "constant": true
  }
];

window.addEventListener('load', async () => {
    if (window.ethereum) {
        await window.ethereum.request({ method: 'eth_requestAccounts' });
        const web3 = new Web3(window.ethereum);
        const accounts = await web3.eth.getAccounts();
        account = accounts[0];
        contract = new web3.eth.Contract(abi, contractAddress);

        // Attach form submit event
        const form = document.getElementById('verificationForm');
        if (form) {
            form.addEventListener('submit', async function(e) {
                e.preventDefault();
                await register();
            });
        }
    } else {
        alert('Install MetaMask!');
    }
});

async function register() {
    const accounts = await ethereum.request({ method: 'eth_requestAccounts' });
    const firstName = document.getElementById('firstName').value;
    const lastName = document.getElementById('lastName').value;
    const email = document.getElementById('email').value;
    const dob = document.getElementById('dob').value;
    const addressDetail = document.getElementById('address').value;
    const city = document.getElementById('city').value;
    const pincode = document.getElementById('pincode').value;
    const aadhar = document.getElementById('aadhar').value;
    const idType = document.getElementById('idType').value;
    const idNumber = document.getElementById('idNumber').value;

    await contract.methods.registerUser(
        firstName,
        lastName,
        email,
        dob,
        addressDetail,
        city,
        pincode,
        aadhar,
        idType,
        idNumber
    ).send({ from: accounts[0] });
}

async function viewUser() {
    const accounts = await ethereum.request({ method: 'eth_requestAccounts' });
    const userAddress = accounts[0];
    const userData = await contract.methods.getUser(userAddress).call();
    document.getElementById('kycData').innerText =
        `First Name: ${userData[0]}
Last Name: ${userData[1]}
Email: ${userData[2]}
DOB: ${userData[3]}
Address: ${userData[4]}
City: ${userData[5]}
PIN Code: ${userData[6]}
Aadhar: ${userData[7]}
ID Type: ${userData[8]}
ID Number: ${userData[9]}
Verified: ${userData[10]}`;
}
