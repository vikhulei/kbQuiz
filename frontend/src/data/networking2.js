const networkingQuestions2 = [
{
    id: "net-112",
    type: "written",
    category: "Networking2",
    question: "Match each technology or table to its purpose.\n\n1. DNS\n2. ARP\n3. MAC address table\n4. Routing table\n\nA. Destination IP network to next hop or interface\nB. MAC address to switch port\nC. Hostname to IP address\nD. Local IPv4 address to MAC address\n\nEnter four letters in order, without spaces (e.g. ABCD).",
    answers: ["CDBA"],
    explanation: "DNS resolves hostnames to IP addresses. ARP resolves local IPv4 addresses to MAC addresses. Layer 2 switches use MAC address tables to forward Ethernet frames. Routers use routing tables to forward IP packets. Windows normally checks its local DNS resolver cache and hosts file before querying a DNS server."
},
{
    id: "net-113",
    type: "written",
    category: "Networking2",
    question: "After resolving a remote server's hostname to an IPv4 address, what does the workstation use to determine whether that server belongs to its local IP subnet?",
    answers: ["Subnet mask", "Network mask", "CIDR prefix", "Subnet prefix"],
    explanation: "The workstation uses its subnet mask to determine whether the destination IP address is local or remote. The workstation, not the Layer 2 switch, makes this initial decision. If the destination is remote, the workstation consults its routing table."
},
{
    id: "net-114",
    type: "written",
    category: "Networking2",
    question: "A workstation needs to establish an RDP connection to a server on another subnet. Assuming the workstation uses its default route, whose MAC address is used as the destination MAC in the initial Ethernet frame?",
    answers: ["Default gateway", "Default gateway MAC", "Gateway MAC address", "Gateway MAC", "Router MAC address"],
    explanation: "The destination IP address is the remote server's IP, but the destination MAC address is that of the local default gateway. The workstation uses ARP to discover the gateway's MAC address if it is not already cached."
},
{
    id: "net-115",
    type: "written",
    category: "Networking2",
    question: "A Layer 3 switch receives a packet destined for a server in one of its directly connected VLANs. Which protocol does it use to discover the server's MAC address if it is not already cached?",
    answers: ["ARP", "Address Resolution Protocol"],
    explanation: "The Layer 3 switch broadcasts an ARP request within the destination VLAN asking which device owns the destination IPv4 address. The server responds with its MAC address. The gateway then constructs a new Ethernet frame addressed to the server."
},
{
    id: "net-116",
    type: "written",
    category: "Networking2",
    question: "During normal routing across Ethernet networks without NAT, which type of addresses changes at each routed hop while the original source and destination IP addresses remain unchanged?",
    answers: ["MAC addresses", "MAC address", "Ethernet MAC addresses", "Layer 2 addresses"],
    explanation: "Each router removes the incoming Ethernet frame and constructs a new frame for the next network. Its source MAC belongs to the outgoing interface, and its destination MAC belongs to the next hop or final destination. The original source and destination IP addresses remain unchanged unless NAT is performed."
},
{
    id: "net-117",
    type: "written",
    category: "Networking2",
    question: "Match each CIDR prefix to its subnet mask, total IPv4 addresses and usable host addresses.\n\n1. /24\n2. /25\n3. /26\n4. /27\n5. /28\n6. /29\n7. /30\n\nA. 255.255.255.192 - 64 total, 62 usable\nB. 255.255.255.252 - 4 total, 2 usable\nC. 255.255.255.240 - 16 total, 14 usable\nD. 255.255.255.0 - 256 total, 254 usable\nE. 255.255.255.248 - 8 total, 6 usable\nF. 255.255.255.128 - 128 total, 126 usable\nG. 255.255.255.224 - 32 total, 30 usable\n\nEnter seven letters in order, without spaces (e.g. ABCDEFG).",
    answers: ["DFAGCEB"],
    explanation: "Every additional network bit halves the total number of available addresses. Starting at /24, the final subnet mask octet progresses through 0, 128, 192, 224, 240, 248 and 252. For ordinary IPv4 subnets, subtract two addresses for the network and broadcast addresses. Special exceptions apply to /31 and /32."
},
{
    id: "net-118",
    type: "written",
    category: "Networking2",
    question: "A workstation has the IPv4 address 192.168.1.130/26. Match each address type to the correct IP address.\n\n1. Network address\n2. First usable address\n3. Last usable address\n4. Broadcast address\n\nA. 192.168.1.191\nB. 192.168.1.129\nC. 192.168.1.128\nD. 192.168.1.190\n\nEnter four letters in order, without spaces (e.g. ABCD).",
    answers: ["CBDA"],
    explanation: "A /26 subnet contains 64 addresses. This subnet starts at 192.168.1.128 and ends at 192.168.1.191. The first address is the network address, not the gateway. A gateway may be assigned any usable address, although the first or last usable address is commonly chosen."
},
{
    id: "net-119",
    type: "written",
    category: "Networking2",
    question: "A router has the following routes:\n\n0.0.0.0/0 via 192.168.1.1, metric 5\n10.0.0.0/8 via 192.168.1.2, metric 10\n10.20.0.0/16 via 192.168.1.3, metric 20\n10.20.30.0/24 via 192.168.1.4, metric 30\n\nWhich next-hop IP address will be selected for destination 10.20.30.50?",
    answers: ["192.168.1.4"],
    explanation: "All four routes match the destination IP address, but the /24 route is the most specific. Longest Prefix Match takes priority over route metrics, so the /24 route is selected despite having the highest metric."
},
{
    id: "net-120",
    type: "written",
    category: "Networking2",
    question: "Which IPv4 routing prefix matches every possible IPv4 destination and is used when no more specific route is available?",
    answers: ["0.0.0.0/0", "0.0.0.0/0 default route"],
    explanation: "The default route matches every IPv4 address. It is used when no more specific route matches and normally forwards packets to an upstream router or firewall. If neither a specific route nor a default route exists, the packet is dropped and an ICMP Destination Unreachable message may be returned."
},
{
    id: "net-121",
    type: "written",
    category: "Networking2",
    question: "Two otherwise equivalent routes to the same destination network have metrics of 10 and 30. Which metric is normally preferred?",
    answers: ["10", "Metric 10", "Lower metric"],
    explanation: "A metric represents the cost or preference of a route. Among otherwise comparable routes, a lower metric is normally preferred. RIP uses hop count, while OSPF uses cost, typically based on interface bandwidth. Metrics are not necessarily directly comparable between different routing protocols."
},

];

export default networkingQuestions2;