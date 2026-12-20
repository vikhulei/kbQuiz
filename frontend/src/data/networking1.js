const networkingQuestions1 = [

{
    id: "net-101",
    type: "written",
    category: "Networking1",
    question: "Match each concept to its purpose.\n\n1. VLAN\n2. IP subnet\n3. Inter-VLAN routing\n4. Physical network isolation\n\nA. Forwarding packets between VLANs\nB. Separate Layer 2 broadcast domain\nC. Separate physical switching infrastructure\nD. IP network defined by a subnet mask\n\nEnter four letters in order, without spaces (e.g. ABCD).",
    answers: ["BDAC"],
    explanation: "VLANs separate networks at Layer 2, while subnets divide IP address space at Layer 3. Inter-VLAN routing enables communication between VLANs. Separate physical switches can provide isolation without VLANs."
},
{
    id: "net-102",
    type: "written",
    category: "Networking1",
    question: "Two different IP subnets use separate routers but share the same Layer 2 switch. What technology should be configured to separate their broadcast domains?",
    answers: ["VLAN", "VLANs", "Virtual LANs", "VLAN segmentation"],
    explanation: "Different IP subnets alone do not provide Layer 2 isolation. VLANs separate broadcast domains on shared switching infrastructure. If the networks are physically isolated using separate switches, VLANs may not be necessary."
},
{
    id: "net-103",
    type: "written",
    category: "Networking1",
    question: "Ten workstations in VLAN 10 and five servers in VLAN 20 are directly connected to the same switch. What type of switch ports should these fifteen devices normally use?",
    answers: ["Access ports", "Access port", "VLAN access ports"],
    explanation: "An access port normally belongs to one VLAN and connects an end device. The switch associates incoming untagged Ethernet frames with the VLAN configured on that port."
},
{
    id: "net-104",
    type: "written",
    category: "Networking1",
    question: "Which IEEE standard defines VLAN tagging on Ethernet trunk connections?",
    answers: ["802.1Q", "IEEE 802.1Q", "802.1q"],
    explanation: "802.1Q allows traffic from multiple VLANs to travel over a single physical Ethernet or fibre connection. A switch can have multiple trunk ports connecting it to several other switches. A trunk is a logical connection, not a special cable."
},
{
    id: "net-105",
    type: "written",
    category: "Networking1",
    question: "Match each Networking1 term to its description.\n\n1. Access port\n2. Trunk port\n3. Native VLAN\n\nA. VLAN typically transmitted untagged across a trunk\nB. Normally carries untagged traffic for one VLAN\nC. Carries traffic for multiple VLANs using VLAN tags\n\nEnter three letters in order, without spaces (e.g. ABC).",
    answers: ["BCA"],
    explanation: "Access ports normally carry untagged traffic for a single VLAN. Trunk ports carry multiple VLANs using 802.1Q tags. The native VLAN is typically transmitted untagged on an 802.1Q trunk."
},
{
    id: "net-106",
    type: "written",
    category: "Networking1",
    question: "Two VLANs exist on the same physical switch. Which type of switch can route traffic between them without using an external router or trunk connection?",
    answers: ["Layer 3 switch", "L3 switch", "Layer three switch", "Multilayer switch"],
    explanation: "A Layer 3 switch can perform both Layer 2 switching and Layer 3 routing. With correctly configured VLAN interfaces and IP routing, it can route traffic between directly connected VLANs internally."
},
{
    id: "net-107",
    type: "written",
    category: "Networking1",
    question: "Which MAC address in an incoming Ethernet frame does a Layer 2 switch use to populate its MAC address table?",
    answers: ["Source MAC address", "Source MAC", "Source address", "Source"],
    explanation: "A switch learns the source MAC address of an incoming Ethernet frame and associates it with the incoming switch port and VLAN. It uses the destination MAC address to decide where to forward the frame."
},
{
    id: "net-108",
    type: "written",
    category: "Networking1",
    question: "What is the process called when a switch forwards a unicast Ethernet frame with an unknown destination MAC address through all other forwarding ports in the same VLAN?",
    answers: ["Unknown unicast flooding", "Unicast flooding", "Frame flooding", "Flooding"],
    explanation: "The switch already has the destination MAC address in the frame, but it does not know which port leads to that MAC address. It floods the frame within the VLAN, excluding the incoming port. When the destination device sends a frame, the switch learns its location."
},
{
    id: "net-109",
    type: "written",
    category: "Networking1",
    question: "A switch has learned a computer's MAC address on port 2. The computer is disconnected and moved to port 5 in the same VLAN. After the computer transmits a new Ethernet frame, which port will its MAC address be associated with?",
    answers: ["5", "Port 5", "Switch port 5"],
    explanation: "Switch MAC address tables are dynamic. The switch learns the computer's new location from the source MAC address of the frame arriving on port 5. The computer's IP and MAC addresses remain unchanged, so its ARP mappings do not need to change."
},
{
    id: "net-110",
    type: "written",
    category: "Networking1",
    question: "Two switches are connected using two independent trunk connections. Which protocol prevents the redundant connections from creating a Layer 2 loop?",
    answers: ["STP", "Spanning Tree Protocol", "RSTP", "Rapid Spanning Tree Protocol"],
    explanation: "STP creates a loop-free topology by blocking redundant forwarding paths. If an active connection fails, STP can recalculate the topology and activate an alternative path. RSTP performs this process more quickly."
},
{
    id: "net-111",
    type: "written",
    category: "Networking1",
    question: "Two switches are connected by redundant links without STP. Broadcast Ethernet frames repeatedly circulate between the switches. What is the resulting network condition called?",
    answers: ["Broadcast storm", "Broadcast storms"],
    explanation: "A switch forwards broadcast frames through all forwarding ports in the same VLAN except the incoming port. With redundant links, the frame can return through another port and circulate repeatedly. Ethernet frames have no TTL field to stop this circulation, potentially causing a broadcast storm."
},


];

export default networkingQuestions1;