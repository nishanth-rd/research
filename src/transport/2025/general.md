# Autonomous Mobility & Robotics (2025) — General

<Badge type="tip" text="1 entries" />

## 5G-Advanced C-V2X: Direct Sidelink Communications for Cooperative Automated Driving

<Badge type="tip" text="2025" /> <Badge type="info" text="top researchers" /> <Badge type="info" text="industry dev attention" />

**Authors:** 3GPP Automotive Telematics Working Group  
**Tags:** `C-V2X` `5G-Advanced` `Direct Sidelink` `Cooperative Safety`  
**Link:** [https://www.3gpp.org/release-18](https://www.3gpp.org/release-18)

Defines Release 18 5G-Advanced direct sidelink protocols for sub-millisecond vehicle-to-vehicle sensor sharing.

::: details Summary & Deep Dive
**Key Highlights**

- Plain-English Overview: Lets nearby cars talk directly to each other without cell towers, sharing camera feeds to 'see through' the semi-truck ahead before passing.
- Core Novelty & Architecture: Decentralized resource allocation (Mode 2) with millimeter-wave sidelink beamforming, supporting cooperative perception message sharing.
- Empirical Results & Impact: Achieved 99.999% transmission reliability at sub-3ms latency, establishing the foundation for cooperative highway automation.

**Core Objective**

- Direct Vehicle-to-Vehicle Sidelink: Enable nearby vehicles to exchange perception feeds directly without relying on cellular base stations.
- Cooperative Highway Automation: Deliver sub-millisecond to few-millisecond reliability for cooperative maneuvering and see-through passing.

**Key Outcomes**

- Ultra-Reliable Low Latency: Achieved 99.999% transmission reliability at sub-3ms latency in Release 18 5G-Advanced sidelink specifications.
- Cooperative Perception Foundation: Established decentralized Mode 2 resource allocation and mmWave sidelink beamforming for sensor sharing.

**Future Scope**

- Release 19+ Semantic Feature Sharing: Standardizing neural feature compression formats natively inside V2X transport profiles.
- Cross-Vendor Interoperability: Ensuring deterministic cryptographic authentication across multi-OEM cooperative highway convoys.

**Important Concepts**

- 5G-Advanced Release 18 Sidelink: Direct device-to-device radio link bypassing cellular tower round-trips.
- Decentralized Mode 2 Allocation: Allows vehicles to schedule radio spectrum autonomously without network coverage.
- mmWave Sidelink Beamforming: Increases directional bandwidth for high-rate cooperative sensor streams.

**Why Read & Learn**

- Telecoms Meets Autonomy: Essential specification reference for engineers designing connected fleet and RSU communication stacks.
- Hard Latency Guarantees: Explains how Mode 2 direct sidelink achieves 99.999% reliability under 3ms.

**Architecture Flow**

```text
┌───────────────────┐ ┌────────────────────┐
│ Vehicle A Sensors │ │ Vehicle B / RSU    │
└──────────┬────────┘ └─────────┬──────────┘
           ▼                    ▼
┌──────────────────────────────────────────┐
│  5G-Adv Rel-18 Mode 2 Resource Alloc.    │
│  (Decentralized Direct Sidelink PHY/MAC) │
└────────────────────┬─────────────────────┘
                     ▼
┌──────────────────────────────────────────┐
│  mmWave Sidelink Beamforming Link        │
│  (Sub-3ms, 99.999% Reliability)          │
└────────────────────┬─────────────────────┘
                     ▼
┌──────────────────────────────────────────┐
│  Cooperative See-Through Driving Safety  │
└──────────────────────────────────────────┘
```

:::

