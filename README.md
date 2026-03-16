# IPv4 CIDR & Subnet Calculator

A simple and powerful **IPv4 CIDR and Subnet Calculator** that provides detailed network information for a given IP address and subnet mask.

This tool calculates subnet details such as network address, broadcast address, usable host range, subnet mask, wildcard mask, CIDR notation, IP class, IP type, and multiple alternative representations of the IP address.

---

## 🌐 Live Demo

You can use the calculator here:

- https://cidr.ritikaa.in
- https://cidr.udayupadhyay.in

---

## ✨ Features

- Calculate **IPv4 subnet details**
- Shows **Network Address**
- Shows **Broadcast Address**
- Displays **Usable Host Range**
- Calculates **Total Hosts and Usable Hosts**
- Displays **Subnet Mask and Wildcard Mask**
- Shows **CIDR Notation**
- Detects **IP Class (A, B, C, D, E)**
- Detects **IP Type (Private / Public)**

### Additional IP Information

The calculator also provides advanced representations of the IP address:

- Short notation (IP/CIDR)
- Binary ID
- Integer ID
- Hexadecimal ID
- Reverse DNS (`in-addr.arpa`)
- IPv4 Mapped IPv6 Address
- 6to4 Prefix

### Subnet List

- Generates **all possible networks within the selected prefix**
- Displays **Network Address**
- Displays **Host Range**
- Displays **Broadcast Address**
- Automatically **highlights the subnet containing the entered IP**

---

## 📷 Example Output

Input:

```
IP Address: 10.254.200.1
Subnet: /20
```

Output includes:

```
Network Address: 10.254.192.0
Broadcast Address: 10.254.207.255
Usable Range: 10.254.192.1 - 10.254.207.254
Total Hosts: 4096
Usable Hosts: 4094
```

Additional information:

```
Binary ID: 00001010111111101100100000000001
Integer ID: 184469505
Hex ID: 0x0afec801
Reverse DNS: 1.200.254.10.in-addr.arpa
IPv4 Mapped Address: ::ffff:10.254.200.1
6to4 Prefix: 2002:0afe:c801::/48
```

---

## 🛠 Technologies Used

- **HTML5**
- **CSS3**
- **JavaScript (Vanilla JS)**

No external libraries or frameworks are required.

---

## 📂 Project Structure

```
cidr-calculator/
│
├── index.html
├── style.css
├── script.js
└── README.md
```

---

## ⚙️ How to Run Locally

1. Clone the repository

```
git clone https://github.com/your-username/cidr-calculator.git
```

2. Open the project folder

3. Open **index.html** in your browser

No build tools or dependencies are required.

---

## 📌 Use Cases

This tool is useful for:

- Network engineers
- System administrators
- DevOps engineers
- Students learning networking
- Anyone working with IPv4 subnetting

---

## 📄 License

This project is open-source and free to use.

---

## 👨‍💻 Author

Developed by **Uday Upadhyay**
