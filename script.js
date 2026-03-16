function ipToInt(ip) {
  let p = ip.split(".").map(Number);
  return (
    ((p[0] << 24) >>> 0) + ((p[1] << 16) >>> 0) + ((p[2] << 8) >>> 0) + p[3]
  );
}

function intToIp(int) {
  return [
    (int >>> 24) & 255,
    (int >>> 16) & 255,
    (int >>> 8) & 255,
    int & 255,
  ].join(".");
}

function maskFromCIDR(cidr) {
  return cidr === 0 ? 0 : ~((1 << (32 - cidr)) - 1) >>> 0;
}

function binaryMask(mask) {
  return intToIp(mask)
    .split(".")
    .map((x) => Number(x).toString(2).padStart(8, "0"))
    .join(".");
}

function ipToBinary32(ip) {
  return ip
    .split(".")
    .map((x) => Number(x).toString(2).padStart(8, "0"))
    .join("");
}

function ipToHex(ip) {
  return ip
    .split(".")
    .map((x) => Number(x).toString(16).padStart(2, "0"))
    .join("");
}

function reverseDNS(ip) {
  return ip.split(".").reverse().join(".") + ".in-addr.arpa";
}

function ipClass(ip) {
  let first = parseInt(ip.split(".")[0]);

  if (first <= 127) return "A";
  if (first <= 191) return "B";
  if (first <= 223) return "C";
  if (first <= 239) return "D (Multicast)";
  return "E (Reserved)";
}

function ipType(ip) {
  let p = ip.split(".").map(Number);

  if (p[0] === 10) return "Private";
  if (p[0] === 172 && p[1] >= 16 && p[1] <= 31) return "Private";
  if (p[0] === 192 && p[1] === 168) return "Private";

  return "Public";
}

function validIP(ip) {
  let parts = ip.split(".");
  if (parts.length !== 4) return false;

  for (let p of parts) {
    let n = Number(p);
    if (isNaN(n) || n < 0 || n > 255) return false;
  }

  return true;
}

function calculate() {
  let ip = document.getElementById("ip").value.trim();
  let cidr = parseInt(document.getElementById("cidr").value);
  let error = document.getElementById("error");

  error.innerText = "";

  if (!validIP(ip)) {
    error.innerText = "Invalid IPv4 address. Example: 192.168.1.1";
    return;
  }

  let ipInt = ipToInt(ip);
  let mask = maskFromCIDR(cidr);

  let network = ipInt & mask;
  let broadcast = network | (~mask >>> 0);

  let first = network + 1;
  let last = broadcast - 1;

  let total = Math.pow(2, 32 - cidr);
  let usable = total - 2;

  document.getElementById("ipOut").innerText = ip;
  document.getElementById("network").innerText = intToIp(network);
  document.getElementById("broadcast").innerText = intToIp(broadcast);
  document.getElementById("range").innerText =
    intToIp(first) + " - " + intToIp(last);
  document.getElementById("total").innerText = total;
  document.getElementById("usable").innerText = usable;
  document.getElementById("mask").innerText = intToIp(mask);
  document.getElementById("wildcard").innerText = intToIp(~mask >>> 0);
  document.getElementById("binary").innerText = binaryMask(mask);
  document.getElementById("cidrOut").innerText = "/" + cidr;
  document.getElementById("classOut").innerText = ipClass(ip);
  document.getElementById("type").innerText = ipType(ip);

  /* extra fields */

  document.getElementById("shortIP").innerText = ip + " /" + cidr;
  document.getElementById("binaryID").innerText = ipToBinary32(ip);
  document.getElementById("integerID").innerText = ipInt;
  document.getElementById("hexID").innerText = "0x" + ipToHex(ip);
  document.getElementById("reverseDNS").innerText = reverseDNS(ip);
  document.getElementById("ipv6Mapped").innerText = "::ffff:" + ip;
  document.getElementById("sixToFour").innerText =
    "2002:" +
    ipToHex(ip)
      .match(/.{1,4}/g)
      .join(":") +
    "::/48";

  generateSubnets(network, cidr, ipInt, ip);

  document.getElementById("resultSection").style.display = "block";
  document.getElementById("subnetSection").style.display = "block";
}

function generateSubnets(network, cidr, ipInt, ip) {
  let tbody = document.querySelector("#subnetTable tbody");
  tbody.innerHTML = "";

  let parentCIDR;

  if (cidr >= 24) parentCIDR = 24;
  else if (cidr >= 16) parentCIDR = 16;
  else parentCIDR = 8;

  let parentMask = maskFromCIDR(parentCIDR);
  let parentNetwork = network & parentMask;

  let blockSize = Math.pow(2, 32 - cidr);
  let parentSize = Math.pow(2, 32 - parentCIDR);

  let totalSubnets = parentSize / blockSize;

  let parts = ip.split(".");

  document.getElementById("subnetTitle").innerText =
    `All ${totalSubnets} of the Possible /${cidr} Networks for ${parts[0]}.${parts[1]}.*.*`;

  for (let i = 0; i < totalSubnets; i++) {
    let net = parentNetwork + i * blockSize;
    let broad = net + blockSize - 1;

    let first = net + 1;
    let last = broad - 1;

    let highlight = "";

    if (ipInt >= net && ipInt <= broad) highlight = "currentSubnet";

    let row = `
<tr class="${highlight}">
<td>${intToIp(net)}</td>
<td>${intToIp(first)} - ${intToIp(last)}</td>
<td>${intToIp(broad)}</td>
</tr>
`;

    tbody.innerHTML += row;
  }
}

function populateCIDR() {
  let select = document.getElementById("cidr");

  for (let i = 32; i >= 1; i--) {
    let mask = intToIp(maskFromCIDR(i));

    let option = document.createElement("option");

    option.value = i;
    option.textContent = mask + " /" + i;

    select.appendChild(option);
  }

  select.value = 24;
}

populateCIDR();

document.getElementById("calculateBtn").addEventListener("click", calculate);
