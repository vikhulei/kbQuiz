const networkingQuestions3 = [

{
    id: "net-122",
    type: "written",
    category: "Networking3",
    question: "Match each route type to how it is created.\n\n1. Connected route\n2. Static route\n3. Dynamic route\n\nA. Learned from other routers using routing protocols\nB. Automatically created for an active, directly connected network interface\nC. Manually configured by a network administrator\n\nEnter three letters in order, without spaces (e.g. ABC).",
    answers: ["BCA"],
    explanation: "Connected routes are automatically added for networks directly attached to active router interfaces. Static routes are manually configured. Dynamic routes are learned through routing protocols such as OSPF. Routers cannot independently discover all remote networks by ordinary network broadcasts."
},
{
    id: "net-123",
    type: "written",
    category: "Networking3",
    question: "Which dynamic routing protocol discovers neighbouring routers using Hello messages, exchanges network topology information and selects paths based on cost?",
    answers: ["OSPF", "Open Shortest Path First"],
    explanation: "OSPF is a dynamic link-state routing protocol commonly used within corporate networks. Routers discover neighbours, exchange topology information and calculate the best available paths using cost, typically based on bandwidth. OSPF can automatically recalculate paths if connections fail."
},
{
    id: "net-124",
    type: "written",
    category: "Networking3",
    question: "Router A has IP address 10.0.0.1. Router B has IP address 10.0.0.2 on the same network and 192.168.2.1 on its second interface. Which next-hop IP address should Router A use for a route to 192.168.2.0/24?",
    answers: ["10.0.0.2"],
    explanation: "The next hop is the reachable interface of the next router. Router A forwards traffic to Router B using 10.0.0.2. Router B then forwards the packet to its directly connected network. Although 192.168.2.1 is the gateway for devices in that remote network, it is not Router A's directly reachable next hop."
},
{
    id: "net-125",
    type: "written",
    category: "Networking3",
    question: "A firewall allows an internal computer to initiate an outbound HTTPS connection and automatically recognises legitimate return traffic without requiring a separate inbound rule. What firewall feature enables this?",
    answers: ["Stateful inspection", "Stateful firewall", "Stateful packet inspection", "Connection tracking", "Stateful filtering"],
    explanation: "A stateful firewall maintains a connection table and recognises traffic belonging to established connections. A stateless firewall evaluates individual packets without maintaining connection state. Deep packet inspection examines packet contents and application traffic."
},
{
    id: "net-126",
    type: "written",
    category: "Networking3",
    question: "Match each NAT technology to its description.\n\n1. Basic NAT\n2. PAT\n3. SNAT\n4. DNAT\n\nA. Translates the destination IP address\nB. One-to-one address translation without port translation\nC. Translates the source IP address\nD. Allows multiple devices to share one public IP using port translation\n\nEnter four letters in order, without spaces (e.g. ABCD).",
    answers: ["BDCA"],
    explanation: "NAT is the general technology. Basic NAT translates IP addresses without translating ports. PAT allows simultaneous many-to-one mappings using transport-layer ports. SNAT describes source address translation, and DNAT describes destination address translation. These categories can overlap."
},
{
    id: "net-127",
    type: "written",
    category: "Networking3",
    question: "Two computers with different private IP addresses connect to the same external server using the same TCP source port. Both share one public IP address. What does PAT change to distinguish their connections?",
    answers: ["Source port", "Source port number", "TCP source port", "Source TCP port"],
    explanation: "PAT translates source IP addresses and changes source port numbers when necessary. If both connections used the same translated IP address and source port towards the same destination, the returning traffic could not be distinguished. PAT maintains separate translation mappings for the connections."
},
{
    id: "net-128",
    type: "written",
    category: "Networking3",
    question: "Match each protocol to its commonly used default port or ports.\n\n1. SNMP\n2. SMTP\n3. NTP\n4. SSH\n5. Telnet\n6. HTTPS\n7. SMB\n8. RDP\n\nA. TCP 443\nB. UDP 123\nC. TCP 22\nD. TCP/UDP 3389\nE. UDP 161/162\nF. TCP 25\nG. TCP 445\nH. TCP 23\n\nEnter eight letters in order, without spaces (e.g. ABCDEFGH).",
    answers: ["EFBCHAGD"],
    explanation: "SNMP uses UDP 161 for polling and UDP 162 for traps. SMTP uses TCP 25 for server-to-server email delivery. NTP uses UDP 123, SSH TCP 22, Telnet TCP 23, HTTPS normally TCP 443, SMB TCP 445 and RDP TCP/UDP 3389."
},
{
    id: "net-129",
    type: "written",
    category: "Networking3",
    question: "Match each protocol to its primary purpose.\n\n1. SNMP\n2. SMTP\n3. NTP\n4. SSH\n5. Telnet\n6. HTTPS\n7. SMB\n8. RDP\n\nA. Graphical remote desktop access\nB. Network device monitoring\nC. Windows file sharing\nD. Secure web communication\nE. Unencrypted remote administration\nF. Time synchronisation\nG. Sending email\nH. Encrypted remote administration\n\nEnter eight letters in order, without spaces (e.g. ABCDEFGH).",
    answers: ["BGFHEDCA"],
    explanation: "SNMP is used by monitoring systems such as Zabbix to retrieve network device statistics. SMTP sends email, NTP synchronises time, SSH provides secure remote administration, Telnet provides unencrypted remote administration, HTTPS secures web traffic, SMB provides file sharing and RDP provides remote desktop access."
},
{
    id: "net-130",
    type: "written",
    category: "Networking3",
    question: "Match each IPv6 address range or address to its purpose.\n\n1. fe80::/10\n2. fc00::/7\n3. 2000::/3\n4. ::1\n5. ::\n6. ff00::/8\n\nA. Multicast\nB. Loopback\nC. Unique local\nD. Unspecified\nE. Global unicast\nF. Link-local\n\nEnter six letters in order, without spaces (e.g. ABCDEF).",
    answers: ["FCEBDA"],
    explanation: "Link-local addresses are used for communication on the local network link and are not forwarded by routers. Unique local addresses are intended for local communications, while global unicast addresses are globally scoped. ::1 is the loopback address, :: is unspecified and ff00::/8 is reserved for multicast. IPv6 uses Neighbour Discovery Protocol instead of ARP."
},

];

export default networkingQuestions3;