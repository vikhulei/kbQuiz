const networkingQuestions = [

{
    id: "net-101",
    type: "written",
    category: "Networking",
    question: "Match each concept to its purpose.\n\n1. VLAN\n2. IP subnet\n3. Inter-VLAN routing\n4. Physical network isolation\n\nA. Forwarding packets between VLANs\nB. Separate Layer 2 broadcast domain\nC. Separate physical switching infrastructure\nD. IP network defined by a subnet mask\n\nEnter four letters in order, without spaces (e.g. ABCD).",
    answers: ["BDAC"],
    explanation: "VLANs separate networks at Layer 2, while subnets divide IP address space at Layer 3. Inter-VLAN routing enables communication between VLANs. Separate physical switches can provide isolation without VLANs."
},
{
    id: "net-102",
    type: "written",
    category: "Networking",
    question: "Two different IP subnets use separate routers but share the same Layer 2 switch. What technology should be configured to separate their broadcast domains?",
    answers: ["VLAN", "VLANs", "Virtual LANs", "VLAN segmentation"],
    explanation: "Different IP subnets alone do not provide Layer 2 isolation. VLANs separate broadcast domains on shared switching infrastructure. If the networks are physically isolated using separate switches, VLANs may not be necessary."
},
{
    id: "net-103",
    type: "written",
    category: "Networking",
    question: "Ten workstations in VLAN 10 and five servers in VLAN 20 are directly connected to the same switch. What type of switch ports should these fifteen devices normally use?",
    answers: ["Access ports", "Access port", "VLAN access ports"],
    explanation: "An access port normally belongs to one VLAN and connects an end device. The switch associates incoming untagged Ethernet frames with the VLAN configured on that port."
},
{
    id: "net-104",
    type: "written",
    category: "Networking",
    question: "Which IEEE standard defines VLAN tagging on Ethernet trunk connections?",
    answers: ["802.1Q", "IEEE 802.1Q", "802.1q"],
    explanation: "802.1Q allows traffic from multiple VLANs to travel over a single physical Ethernet or fibre connection. A switch can have multiple trunk ports connecting it to several other switches. A trunk is a logical connection, not a special cable."
},
{
    id: "net-105",
    type: "written",
    category: "Networking",
    question: "Match each networking term to its description.\n\n1. Access port\n2. Trunk port\n3. Native VLAN\n\nA. VLAN typically transmitted untagged across a trunk\nB. Normally carries untagged traffic for one VLAN\nC. Carries traffic for multiple VLANs using VLAN tags\n\nEnter three letters in order, without spaces (e.g. ABC).",
    answers: ["BCA"],
    explanation: "Access ports normally carry untagged traffic for a single VLAN. Trunk ports carry multiple VLANs using 802.1Q tags. The native VLAN is typically transmitted untagged on an 802.1Q trunk."
},
{
    id: "net-106",
    type: "written",
    category: "Networking",
    question: "Two VLANs exist on the same physical switch. Which type of switch can route traffic between them without using an external router or trunk connection?",
    answers: ["Layer 3 switch", "L3 switch", "Layer three switch", "Multilayer switch"],
    explanation: "A Layer 3 switch can perform both Layer 2 switching and Layer 3 routing. With correctly configured VLAN interfaces and IP routing, it can route traffic between directly connected VLANs internally."
},
{
    id: "net-107",
    type: "written",
    category: "Networking",
    question: "Which MAC address in an incoming Ethernet frame does a Layer 2 switch use to populate its MAC address table?",
    answers: ["Source MAC address", "Source MAC", "Source address", "Source"],
    explanation: "A switch learns the source MAC address of an incoming Ethernet frame and associates it with the incoming switch port and VLAN. It uses the destination MAC address to decide where to forward the frame."
},
{
    id: "net-108",
    type: "written",
    category: "Networking",
    question: "What is the process called when a switch forwards a unicast Ethernet frame with an unknown destination MAC address through all other forwarding ports in the same VLAN?",
    answers: ["Unknown unicast flooding", "Unicast flooding", "Frame flooding", "Flooding"],
    explanation: "The switch already has the destination MAC address in the frame, but it does not know which port leads to that MAC address. It floods the frame within the VLAN, excluding the incoming port. When the destination device sends a frame, the switch learns its location."
},
{
    id: "net-109",
    type: "written",
    category: "Networking",
    question: "A switch has learned a computer's MAC address on port 2. The computer is disconnected and moved to port 5 in the same VLAN. After the computer transmits a new Ethernet frame, which port will its MAC address be associated with?",
    answers: ["5", "Port 5", "Switch port 5"],
    explanation: "Switch MAC address tables are dynamic. The switch learns the computer's new location from the source MAC address of the frame arriving on port 5. The computer's IP and MAC addresses remain unchanged, so its ARP mappings do not need to change."
},
{
    id: "net-110",
    type: "written",
    category: "Networking",
    question: "Two switches are connected using two independent trunk connections. Which protocol prevents the redundant connections from creating a Layer 2 loop?",
    answers: ["STP", "Spanning Tree Protocol", "RSTP", "Rapid Spanning Tree Protocol"],
    explanation: "STP creates a loop-free topology by blocking redundant forwarding paths. If an active connection fails, STP can recalculate the topology and activate an alternative path. RSTP performs this process more quickly."
},
{
    id: "net-111",
    type: "written",
    category: "Networking",
    question: "Two switches are connected by redundant links without STP. Broadcast Ethernet frames repeatedly circulate between the switches. What is the resulting network condition called?",
    answers: ["Broadcast storm", "Broadcast storms"],
    explanation: "A switch forwards broadcast frames through all forwarding ports in the same VLAN except the incoming port. With redundant links, the frame can return through another port and circulate repeatedly. Ethernet frames have no TTL field to stop this circulation, potentially causing a broadcast storm."
},
{
    id: "net-112",
    type: "written",
    category: "Networking",
    question: "Match each technology or table to its purpose.\n\n1. DNS\n2. ARP\n3. MAC address table\n4. Routing table\n\nA. Destination IP network to next hop or interface\nB. MAC address to switch port\nC. Hostname to IP address\nD. Local IPv4 address to MAC address\n\nEnter four letters in order, without spaces (e.g. ABCD).",
    answers: ["CDBA"],
    explanation: "DNS resolves hostnames to IP addresses. ARP resolves local IPv4 addresses to MAC addresses. Layer 2 switches use MAC address tables to forward Ethernet frames. Routers use routing tables to forward IP packets. Windows normally checks its local DNS resolver cache and hosts file before querying a DNS server."
},
{
    id: "net-113",
    type: "written",
    category: "Networking",
    question: "After resolving a remote server's hostname to an IPv4 address, what does the workstation use to determine whether that server belongs to its local IP subnet?",
    answers: ["Subnet mask", "Network mask", "CIDR prefix", "Subnet prefix"],
    explanation: "The workstation uses its subnet mask to determine whether the destination IP address is local or remote. The workstation, not the Layer 2 switch, makes this initial decision. If the destination is remote, the workstation consults its routing table."
},
{
    id: "net-114",
    type: "written",
    category: "Networking",
    question: "A workstation needs to establish an RDP connection to a server on another subnet. Assuming the workstation uses its default route, whose MAC address is used as the destination MAC in the initial Ethernet frame?",
    answers: ["Default gateway", "Default gateway MAC", "Gateway MAC address", "Gateway MAC", "Router MAC address"],
    explanation: "The destination IP address is the remote server's IP, but the destination MAC address is that of the local default gateway. The workstation uses ARP to discover the gateway's MAC address if it is not already cached."
},
{
    id: "net-115",
    type: "written",
    category: "Networking",
    question: "A Layer 3 switch receives a packet destined for a server in one of its directly connected VLANs. Which protocol does it use to discover the server's MAC address if it is not already cached?",
    answers: ["ARP", "Address Resolution Protocol"],
    explanation: "The Layer 3 switch broadcasts an ARP request within the destination VLAN asking which device owns the destination IPv4 address. The server responds with its MAC address. The gateway then constructs a new Ethernet frame addressed to the server."
},
{
    id: "net-116",
    type: "written",
    category: "Networking",
    question: "During normal routing across Ethernet networks without NAT, which type of addresses changes at each routed hop while the original source and destination IP addresses remain unchanged?",
    answers: ["MAC addresses", "MAC address", "Ethernet MAC addresses", "Layer 2 addresses"],
    explanation: "Each router removes the incoming Ethernet frame and constructs a new frame for the next network. Its source MAC belongs to the outgoing interface, and its destination MAC belongs to the next hop or final destination. The original source and destination IP addresses remain unchanged unless NAT is performed."
},
{
    id: "net-117",
    type: "written",
    category: "Networking",
    question: "Match each CIDR prefix to its subnet mask, total IPv4 addresses and usable host addresses.\n\n1. /24\n2. /25\n3. /26\n4. /27\n5. /28\n6. /29\n7. /30\n\nA. 255.255.255.192 - 64 total, 62 usable\nB. 255.255.255.252 - 4 total, 2 usable\nC. 255.255.255.240 - 16 total, 14 usable\nD. 255.255.255.0 - 256 total, 254 usable\nE. 255.255.255.248 - 8 total, 6 usable\nF. 255.255.255.128 - 128 total, 126 usable\nG. 255.255.255.224 - 32 total, 30 usable\n\nEnter seven letters in order, without spaces (e.g. ABCDEFG).",
    answers: ["DFAGCEB"],
    explanation: "Every additional network bit halves the total number of available addresses. Starting at /24, the final subnet mask octet progresses through 0, 128, 192, 224, 240, 248 and 252. For ordinary IPv4 subnets, subtract two addresses for the network and broadcast addresses. Special exceptions apply to /31 and /32."
},
{
    id: "net-118",
    type: "written",
    category: "Networking",
    question: "A workstation has the IPv4 address 192.168.1.130/26. Match each address type to the correct IP address.\n\n1. Network address\n2. First usable address\n3. Last usable address\n4. Broadcast address\n\nA. 192.168.1.191\nB. 192.168.1.129\nC. 192.168.1.128\nD. 192.168.1.190\n\nEnter four letters in order, without spaces (e.g. ABCD).",
    answers: ["CBDA"],
    explanation: "A /26 subnet contains 64 addresses. This subnet starts at 192.168.1.128 and ends at 192.168.1.191. The first address is the network address, not the gateway. A gateway may be assigned any usable address, although the first or last usable address is commonly chosen."
},
{
    id: "net-119",
    type: "written",
    category: "Networking",
    question: "A router has the following routes:\n\n0.0.0.0/0 via 192.168.1.1, metric 5\n10.0.0.0/8 via 192.168.1.2, metric 10\n10.20.0.0/16 via 192.168.1.3, metric 20\n10.20.30.0/24 via 192.168.1.4, metric 30\n\nWhich next-hop IP address will be selected for destination 10.20.30.50?",
    answers: ["192.168.1.4"],
    explanation: "All four routes match the destination IP address, but the /24 route is the most specific. Longest Prefix Match takes priority over route metrics, so the /24 route is selected despite having the highest metric."
},
{
    id: "net-120",
    type: "written",
    category: "Networking",
    question: "Which IPv4 routing prefix matches every possible IPv4 destination and is used when no more specific route is available?",
    answers: ["0.0.0.0/0", "0.0.0.0/0 default route"],
    explanation: "The default route matches every IPv4 address. It is used when no more specific route matches and normally forwards packets to an upstream router or firewall. If neither a specific route nor a default route exists, the packet is dropped and an ICMP Destination Unreachable message may be returned."
},
{
    id: "net-121",
    type: "written",
    category: "Networking",
    question: "Two otherwise equivalent routes to the same destination network have metrics of 10 and 30. Which metric is normally preferred?",
    answers: ["10", "Metric 10", "Lower metric"],
    explanation: "A metric represents the cost or preference of a route. Among otherwise comparable routes, a lower metric is normally preferred. RIP uses hop count, while OSPF uses cost, typically based on interface bandwidth. Metrics are not necessarily directly comparable between different routing protocols."
},
{
    id: "net-122",
    type: "written",
    category: "Networking",
    question: "Match each route type to how it is created.\n\n1. Connected route\n2. Static route\n3. Dynamic route\n\nA. Learned from other routers using routing protocols\nB. Automatically created for an active, directly connected network interface\nC. Manually configured by a network administrator\n\nEnter three letters in order, without spaces (e.g. ABC).",
    answers: ["BCA"],
    explanation: "Connected routes are automatically added for networks directly attached to active router interfaces. Static routes are manually configured. Dynamic routes are learned through routing protocols such as OSPF. Routers cannot independently discover all remote networks by ordinary network broadcasts."
},
{
    id: "net-123",
    type: "written",
    category: "Networking",
    question: "Which dynamic routing protocol discovers neighbouring routers using Hello messages, exchanges network topology information and selects paths based on cost?",
    answers: ["OSPF", "Open Shortest Path First"],
    explanation: "OSPF is a dynamic link-state routing protocol commonly used within corporate networks. Routers discover neighbours, exchange topology information and calculate the best available paths using cost, typically based on bandwidth. OSPF can automatically recalculate paths if connections fail."
},
{
    id: "net-124",
    type: "written",
    category: "Networking",
    question: "Router A has IP address 10.0.0.1. Router B has IP address 10.0.0.2 on the same network and 192.168.2.1 on its second interface. Which next-hop IP address should Router A use for a route to 192.168.2.0/24?",
    answers: ["10.0.0.2"],
    explanation: "The next hop is the reachable interface of the next router. Router A forwards traffic to Router B using 10.0.0.2. Router B then forwards the packet to its directly connected network. Although 192.168.2.1 is the gateway for devices in that remote network, it is not Router A's directly reachable next hop."
},
{
    id: "net-125",
    type: "written",
    category: "Networking",
    question: "A firewall allows an internal computer to initiate an outbound HTTPS connection and automatically recognises legitimate return traffic without requiring a separate inbound rule. What firewall feature enables this?",
    answers: ["Stateful inspection", "Stateful firewall", "Stateful packet inspection", "Connection tracking", "Stateful filtering"],
    explanation: "A stateful firewall maintains a connection table and recognises traffic belonging to established connections. A stateless firewall evaluates individual packets without maintaining connection state. Deep packet inspection examines packet contents and application traffic."
},
{
    id: "net-126",
    type: "written",
    category: "Networking",
    question: "Match each NAT technology to its description.\n\n1. Basic NAT\n2. PAT\n3. SNAT\n4. DNAT\n\nA. Translates the destination IP address\nB. One-to-one address translation without port translation\nC. Translates the source IP address\nD. Allows multiple devices to share one public IP using port translation\n\nEnter four letters in order, without spaces (e.g. ABCD).",
    answers: ["BDCA"],
    explanation: "NAT is the general technology. Basic NAT translates IP addresses without translating ports. PAT allows simultaneous many-to-one mappings using transport-layer ports. SNAT describes source address translation, and DNAT describes destination address translation. These categories can overlap."
},
{
    id: "net-127",
    type: "written",
    category: "Networking",
    question: "Two computers with different private IP addresses connect to the same external server using the same TCP source port. Both share one public IP address. What does PAT change to distinguish their connections?",
    answers: ["Source port", "Source port number", "TCP source port", "Source TCP port"],
    explanation: "PAT translates source IP addresses and changes source port numbers when necessary. If both connections used the same translated IP address and source port towards the same destination, the returning traffic could not be distinguished. PAT maintains separate translation mappings for the connections."
},
{
    id: "net-128",
    type: "written",
    category: "Networking",
    question: "Match each protocol to its commonly used default port or ports.\n\n1. SNMP\n2. SMTP\n3. NTP\n4. SSH\n5. Telnet\n6. HTTPS\n7. SMB\n8. RDP\n\nA. TCP 443\nB. UDP 123\nC. TCP 22\nD. TCP/UDP 3389\nE. UDP 161/162\nF. TCP 25\nG. TCP 445\nH. TCP 23\n\nEnter eight letters in order, without spaces (e.g. ABCDEFGH).",
    answers: ["EFBCHAGD"],
    explanation: "SNMP uses UDP 161 for polling and UDP 162 for traps. SMTP uses TCP 25 for server-to-server email delivery. NTP uses UDP 123, SSH TCP 22, Telnet TCP 23, HTTPS normally TCP 443, SMB TCP 445 and RDP TCP/UDP 3389."
},
{
    id: "net-129",
    type: "written",
    category: "Networking",
    question: "Match each protocol to its primary purpose.\n\n1. SNMP\n2. SMTP\n3. NTP\n4. SSH\n5. Telnet\n6. HTTPS\n7. SMB\n8. RDP\n\nA. Graphical remote desktop access\nB. Network device monitoring\nC. Windows file sharing\nD. Secure web communication\nE. Unencrypted remote administration\nF. Time synchronisation\nG. Sending email\nH. Encrypted remote administration\n\nEnter eight letters in order, without spaces (e.g. ABCDEFGH).",
    answers: ["BGFHEDCA"],
    explanation: "SNMP is used by monitoring systems such as Zabbix to retrieve network device statistics. SMTP sends email, NTP synchronises time, SSH provides secure remote administration, Telnet provides unencrypted remote administration, HTTPS secures web traffic, SMB provides file sharing and RDP provides remote desktop access."
},
{
    id: "net-130",
    type: "written",
    category: "Networking",
    question: "Match each IPv6 address range or address to its purpose.\n\n1. fe80::/10\n2. fc00::/7\n3. 2000::/3\n4. ::1\n5. ::\n6. ff00::/8\n\nA. Multicast\nB. Loopback\nC. Unique local\nD. Unspecified\nE. Global unicast\nF. Link-local\n\nEnter six letters in order, without spaces (e.g. ABCDEF).",
    answers: ["FCEBDA"],
    explanation: "Link-local addresses are used for communication on the local network link and are not forwarded by routers. Unique local addresses are intended for local communications, while global unicast addresses are globally scoped. ::1 is the loopback address, :: is unspecified and ff00::/8 is reserved for multicast. IPv6 uses Neighbour Discovery Protocol instead of ARP."
},

];

export default networkingQuestions;