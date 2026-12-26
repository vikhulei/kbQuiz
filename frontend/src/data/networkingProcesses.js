const networkingProcesses = [


{
    id: "net-201",
    type: "written",
    category: "Networking Processes",
    question: "Describe the process of obtaining an IP address through DHCP, from connecting to the network to renewing the lease. Provide 8 steps using two-word phrases separated by commas.",
    answers: [
        "connect network, DHCP discover, DHCP offer, DHCP request, DHCP acknowledge, duplicate check, apply configuration, renew lease"
    ],
    explanation: "1. Connect network: The client connects to the network.\n2. DHCP discover: The client broadcasts a DHCP Discover message to locate available DHCP servers.\n3. DHCP offer: A DHCP server offers an IP address and network configuration.\n4. DHCP request: The client requests the selected offer.\n5. DHCP acknowledge: The server confirms the IP address lease.\n6. Duplicate check: The client checks for an IP address conflict using ARP.\n7. Apply configuration: The client applies the IP address, subnet mask, default gateway and DNS server settings.\n8. Renew lease: The client attempts to renew the lease before it expires.\n\nThe four main DHCP messages are known as DORA: Discover, Offer, Request and Acknowledge. DHCP uses UDP ports 67 and 68. A DHCP relay can forward DHCP messages between subnets."
},
{
    id: "net-202",
    type: "written",
    category: "Networking Processes",
    question: "Describe the process of resolving a public hostname through DNS, assuming no cached result exists and the DNS resolver performs recursive resolution without a forwarder. Provide 9 steps using two-word phrases separated by commas.",
    answers: [
        "request hostname, application cache, local sources, server cache, root server, TLD server, authoritative server, return IP, establish connection"
    ],
    explanation: "1. Request hostname: An application requests the IP address associated with a hostname.\n2. Application cache: The application checks its own DNS cache, if available.\n3. Local sources: The operating system checks its DNS resolver cache and hosts file.\n4. Server cache: The request is sent to the configured DNS resolver, which checks its cache.\n5. Root server: The resolver queries a root DNS server to identify the appropriate TLD servers.\n6. TLD server: The resolver queries a Top-Level Domain server to identify the authoritative DNS servers.\n7. Authoritative server: The resolver queries the authoritative server for the requested DNS record.\n8. Return IP: The IP address is returned to the client and cached according to the record's TTL.\n9. Establish connection: The application uses the resolved IP address to initiate communication.\n\nDNS uses UDP and TCP port 53. A records contain IPv4 addresses, while AAAA records contain IPv6 addresses. Internal hostnames may be resolved directly by an internal DNS server."
},
{
    id: "net-203",
    type: "written",
    category: "Networking Processes",
    question: "Describe the ARP process when PC-A knows PC-B's IPv4 address but not its MAC address. Both computers belong to the same VLAN and subnet. Include the switch's MAC learning process. Provide 8 steps using two-word phrases separated by commas.",
    answers: [
        "ARP cache, ARP request, source MAC, flood broadcast, ARP reply, destination MAC, ARP cache, transmit frame"
    ],
    explanation: "1. ARP cache: PC-A checks whether PC-B's IP-to-MAC mapping is already cached.\n2. ARP request: PC-A broadcasts an ARP request asking which device owns PC-B's IP address.\n3. Source MAC: The switch learns PC-A's source MAC address and associates it with the incoming port.\n4. Flood broadcast: The switch forwards the broadcast through all other forwarding ports within the same VLAN.\n5. ARP reply: PC-B recognises its IP address and sends a unicast ARP reply containing its MAC address.\n6. Destination MAC: The switch learns PC-B's MAC address from the reply's source MAC field and forwards the reply to PC-A.\n7. ARP cache: PC-A stores PC-B's IP-to-MAC mapping.\n8. Transmit frame: PC-A sends the actual data using PC-B's destination MAC address.\n\nA switch learns MAC addresses from the source MAC field of incoming Ethernet frames. If the destination is on a remote subnet, the workstation resolves the default gateway's MAC address instead."
},
{
    id: "net-204",
    type: "written",
    category: "Networking Processes",
    question: "Describe how PC-A communicates with PC-B when both devices belong to the same subnet and VLAN but are connected to different Layer 2 switches through an 802.1Q trunk. Assume the VLAN is tagged on the trunk and the destination is known by hostname. Provide 9 steps using two-word phrases separated by commas.",
    answers: [
        "resolve hostname, check subnet, resolve MAC, send frame, determine port, tag frame, determine port, remove tag, deliver frame"
    ],
    explanation: "1. Resolve hostname: PC-A obtains PC-B's IP address using DNS.\n2. Check subnet: PC-A determines that PC-B belongs to the same subnet.\n3. Resolve MAC: PC-A obtains PC-B's MAC address using ARP or its ARP cache.\n4. Send frame: PC-A constructs an Ethernet frame and sends it untagged through its access port.\n5. Determine port: The first switch checks its MAC address table to identify the destination port.\n6. Tag frame: The first switch adds an 802.1Q VLAN tag and forwards the frame through the trunk.\n7. Determine port: The second switch checks its MAC address table within the relevant VLAN.\n8. Remove tag: The second switch forwards the frame untagged through PC-B's access port.\n9. Deliver frame: PC-B receives and processes the frame.\n\nNo Layer 3 routing or default gateway is required. If a destination MAC address is unknown to a switch, the frame is flooded through the appropriate forwarding ports within the same VLAN."
},
{
    id: "net-205",
    type: "written",
    category: "Networking Processes",
    question: "Describe how PC-A in VLAN 10 communicates with PC-B in VLAN 20 through two Layer 2 access switches and a Layer 3 core switch. Assume both VLANs are tagged on the trunks and the destination is known by hostname. Provide 13 steps using two-word phrases separated by commas.",
    answers: [
        "resolve hostname, check subnet, resolve gateway, send frame, determine port, tag frame, identify network, resolve MAC, rebuild frame, tag frame, determine port, remove tag, deliver frame"
    ],
    explanation: "1. Resolve hostname: PC-A obtains PC-B's IP address using DNS.\n2. Check subnet: PC-A determines that PC-B belongs to a different subnet.\n3. Resolve gateway: PC-A obtains its default gateway's MAC address using ARP.\n4. Send frame: PC-A sends an untagged Ethernet frame addressed to the gateway's MAC address.\n5. Determine port: The first access switch checks its MAC address table.\n6. Tag frame: The switch adds a VLAN 10 tag and forwards the frame through the trunk.\n7. Identify network: The Layer 3 switch checks its routing table and identifies the destination subnet as directly connected through VLAN 20.\n8. Resolve MAC: The Layer 3 switch obtains PC-B's MAC address using ARP.\n9. Rebuild frame: The Layer 3 switch creates a new Ethernet frame with updated source and destination MAC addresses.\n10. Tag frame: The frame is tagged with VLAN 20 and forwarded through the trunk.\n11. Determine port: The destination access switch checks its MAC address table.\n12. Remove tag: The switch forwards the frame untagged through PC-B's access port.\n13. Deliver frame: PC-B receives the frame.\n\nThe source and destination IP addresses remain unchanged without NAT. The MAC addresses change during routing, and the IP packet's TTL is decreased."
},
{
    id: "net-206",
    type: "written",
    category: "Networking Processes",
    question: "Describe how a workstation communicates with a remote server through multiple routers over Ethernet networks, without NAT. Include route selection, next-hop resolution and packet forwarding. Provide 15 steps using two-word phrases separated by commas.",
    answers: [
        "resolve hostname, check subnet, resolve gateway, send frame, check routes, select route, identify next-hop, decrease TTL, resolve MAC, rebuild frame, forward packet, repeat routing, identify network, resolve destination, deliver packet"
    ],
    explanation: "1. Resolve hostname: The workstation obtains the remote server's IP address using DNS.\n2. Check subnet: The workstation determines that the destination belongs to a remote network.\n3. Resolve gateway: The workstation obtains the default gateway's MAC address using ARP.\n4. Send frame: The workstation sends the frame to its default gateway.\n5. Check routes: The router checks its routing table for matching routes.\n6. Select route: The router selects the most specific matching route using longest prefix match.\n7. Identify next-hop: The router determines the next router's IP address and outgoing interface.\n8. Decrease TTL: The router reduces the IP packet's TTL by one.\n9. Resolve MAC: The router obtains the next hop's MAC address using ARP or its ARP cache.\n10. Rebuild frame: The router creates a new Ethernet frame with updated MAC addresses.\n11. Forward packet: The router forwards the packet towards the next router.\n12. Repeat routing: Subsequent routers repeat the routing and forwarding process.\n13. Identify network: The final router identifies the destination network as directly connected.\n14. Resolve destination: The final router obtains the destination server's MAC address using ARP.\n15. Deliver packet: The final router encapsulates the packet in a new Ethernet frame and delivers it to the server.\n\nWithout NAT, the source and destination IP addresses remain unchanged. MAC addresses change at each Ethernet routing hop. The TTL decreases at each router, including the final router. If no matching route or default route exists, the router drops the packet."
},
{
    id: "net-207",
    type: "written",
    category: "Networking Processes",
    question: "Describe how a workstation with a private IPv4 address accesses a public web server through a stateful firewall that acts as its default gateway and performs PAT. Include outbound and return traffic. Provide 15 steps using two-word phrases separated by commas.",
    answers: [
        "resolve hostname, check subnet, resolve gateway, send frame, check routes, select route, check firewall, translate IP, translate port, store mapping, forward packet, receive response, check state, reverse translation, deliver packet"
    ],
    explanation: "1. Resolve hostname: The workstation obtains the public web server's IP address using DNS.\n2. Check subnet: The workstation determines that the destination is outside its local subnet.\n3. Resolve gateway: The workstation obtains the default gateway's MAC address using ARP.\n4. Send frame: The workstation sends the frame to the default gateway.\n5. Check routes: The gateway checks its routing table.\n6. Select route: The gateway selects the appropriate route, typically the default route towards the ISP.\n7. Check firewall: The firewall verifies that outbound traffic is permitted.\n8. Translate IP: Source NAT replaces the private source IP address with a public IP address.\n9. Translate port: PAT translates the source port if required to maintain a unique connection mapping.\n10. Store mapping: The firewall records the original and translated IP addresses and ports.\n11. Forward packet: The firewall forwards the packet towards the Internet.\n12. Receive response: The firewall receives the response from the public web server.\n13. Check state: The stateful firewall verifies that the response belongs to an existing connection.\n14. Reverse translation: The firewall restores the original private destination IP address and port using the NAT mapping.\n15. Deliver packet: The response is forwarded to the original workstation.\n\nPAT allows multiple private devices to share a public IP address by distinguishing their connections using transport-layer ports. The exact order of firewall and NAT processing depends on the firewall platform."
},
{
    id: "net-208",
    type: "written",
    category: "Networking Processes",
    question: "Describe how an external user accesses an internal web server through a company's public IP address using HTTPS, DNAT and a stateful firewall. Assume the internal server is directly reachable from the firewall. Include incoming and return traffic. Provide 14 steps using two-word phrases separated by commas.",
    answers: [
        "resolve hostname, initiate connection, route packet, identify mapping, translate destination, check firewall, store session, check routes, resolve MAC, forward packet, receive response, check state, reverse translation, return packet"
    ],
    explanation: "1. Resolve hostname: DNS returns the company's public IP address.\n2. Initiate connection: The external device initiates an HTTPS connection to the public IP address on TCP port 443.\n3. Route packet: Internet routers forward the packet towards the company's firewall.\n4. Identify mapping: The firewall identifies the configured DNAT or port forwarding rule.\n5. Translate destination: The firewall replaces the public destination IP address with the internal server's private IP address.\n6. Check firewall: The firewall verifies that the incoming connection is permitted by its security policies.\n7. Store session: The firewall records the connection state and NAT mapping.\n8. Check routes: The firewall identifies the route towards the internal server.\n9. Resolve MAC: The firewall obtains the internal server's MAC address using ARP or its ARP cache.\n10. Forward packet: The firewall delivers the packet to the internal server.\n11. Receive response: The firewall receives the internal server's response.\n12. Check state: The firewall verifies that the response belongs to the existing connection.\n13. Reverse translation: The firewall replaces the internal server's private source IP address with the company's public IP address.\n14. Return packet: The firewall forwards the response to the external user.\n\nDNAT translates the destination IP address and optionally the destination port. Port forwarding allows external clients to access specific internal services. DNAT alone does not authorise traffic; appropriate firewall policies are also required. The exact processing order varies between firewall platforms."
},


];

export default networkingProcesses;