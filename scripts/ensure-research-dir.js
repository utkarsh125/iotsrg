const fs = require("fs")
const path = require("path")

// Define the path to the research markdown directory
const researchDir = path.join(process.cwd(), "app/md-research")

// Create the directory if it doesn't exist
if (!fs.existsSync(researchDir)) {
  try {
    fs.mkdirSync(researchDir, { recursive: true })
    console.log("Created research markdown directory:", researchDir)

    // Create a sample research paper
    const samplePaper = `---
title: "Securing IoT Devices Against Side-Channel Attacks"
date: "2023-06-15"
author: "Dr. Jane Smith"
excerpt: "This paper explores novel approaches to protect IoT devices from power analysis and electromagnetic side-channel attacks."
---

# Securing IoT Devices Against Side-Channel Attacks

## Table of Contents

## Abstract

Side-channel attacks exploit information leaked during the normal operation of a device, such as power consumption, electromagnetic emissions, or timing information. These attacks pose a significant threat to IoT devices, which often operate in physically accessible environments.

## Introduction

The proliferation of Internet of Things (IoT) devices has created new security challenges. Unlike traditional computing systems, IoT devices often operate in physically accessible environments, making them vulnerable to side-channel attacks. These attacks exploit information leaked through physical channels such as power consumption, electromagnetic emissions, or timing information.

## Common Side-Channel Attacks on IoT Devices

### Power Analysis Attacks

Power analysis attacks exploit the relationship between power consumption and the operations being performed by a device. Simple Power Analysis (SPA) involves direct observation of power consumption patterns, while Differential Power Analysis (DPA) uses statistical methods to extract information from multiple power traces.

### Electromagnetic Analysis

Electromagnetic Analysis (EMA) attacks capture and analyze electromagnetic emissions from a device. These emissions can reveal information about the operations being performed, similar to power analysis attacks.

### Timing Attacks

Timing attacks exploit variations in the time it takes to perform different operations. For example, if a cryptographic algorithm takes different amounts of time to process different inputs, an attacker might be able to deduce information about the secret key.

## Countermeasures

### Hardware-Level Countermeasures

1. **Shielding**: Physical shielding can reduce electromagnetic emissions and make EMA attacks more difficult.
2. **Balanced Logic**: Using balanced logic designs can help ensure that power consumption is constant regardless of the data being processed.
3. **Noise Generation**: Adding random noise to power consumption or timing can make it harder to extract useful information.

### Software-Level Countermeasures

1. **Constant-Time Algorithms**: Implementing algorithms that take the same amount of time regardless of input can prevent timing attacks.
2. **Randomization**: Adding random delays or operations can make power analysis more difficult.
3. **Masking**: Splitting sensitive data into random shares that are processed separately can protect against power analysis.

## Case Study: Securing a Smart Lock

We implemented and evaluated several countermeasures on a commercial smart lock. Our results show that a combination of hardware shielding, balanced logic, and software randomization can significantly reduce the success rate of side-channel attacks.

## Conclusion

Side-channel attacks pose a significant threat to IoT devices, but a combination of hardware and software countermeasures can provide effective protection. Future work should focus on developing lightweight countermeasures suitable for resource-constrained IoT devices.

## References

1. Kocher, P., Jaffe, J., & Jun, B. (1999). Differential Power Analysis. In Advances in Cryptology — CRYPTO' 99.
2. Mangard, S., Oswald, E., & Popp, T. (2007). Power Analysis Attacks: Revealing the Secrets of Smart Cards.
3. Genkin, D., Pachmanov, L., Pipman, I., & Tromer, E. (2016). ECDH Key-Extraction via Low-Bandwidth Electromagnetic Attacks on PCs.
`

    fs.writeFileSync(path.join(researchDir, "securing-iot-devices-against-side-channel-attacks.md"), samplePaper)
    console.log("Created sample research paper")

    // Create another sample research paper
    const samplePaper2 = `---
title: "Firmware Analysis Techniques for IoT Security"
date: "2023-08-22"
author: "Dr. Michael Chen"
excerpt: "A comprehensive review of static and dynamic analysis methods for identifying vulnerabilities in IoT firmware."
---

# Firmware Analysis Techniques for IoT Security

## Table of Contents

## Abstract

Firmware is the foundation of IoT device functionality, making firmware security critical to the overall security posture of IoT ecosystems. This paper presents a comprehensive review of firmware analysis techniques for identifying security vulnerabilities in IoT devices.

## Introduction

IoT devices rely on firmware to control their operation. Vulnerabilities in firmware can lead to device compromise, data breaches, and even physical harm in some cases. Analyzing firmware for security vulnerabilities is challenging due to the diversity of architectures, operating systems, and proprietary components used in IoT devices.

## Static Analysis Techniques

### Binary Analysis

Binary analysis involves examining the compiled firmware without executing it. Techniques include:

1. **Disassembly**: Converting machine code back to assembly language for analysis.
2. **Control Flow Analysis**: Mapping the possible execution paths through the program.
3. **Data Flow Analysis**: Tracking how data moves through the program.

### Source Code Analysis

When source code is available, additional techniques can be applied:

1. **Pattern Matching**: Searching for known vulnerable code patterns.
2. **Taint Analysis**: Tracking untrusted input through the program.
3. **Symbolic Execution**: Exploring multiple execution paths simultaneously.

## Dynamic Analysis Techniques

### Emulation

Emulation involves running the firmware in a simulated environment:

1. **Full System Emulation**: Simulating the entire hardware platform.
2. **Partial Emulation**: Emulating only specific components or functions.

### Hardware-Based Analysis

Hardware-based techniques involve interacting with the actual device:

1. **UART/JTAG Debugging**: Using hardware interfaces to monitor execution.
2. **Fault Injection**: Deliberately introducing faults to observe behavior.
3. **Side-Channel Analysis**: Monitoring power consumption, electromagnetic emissions, or timing.

## Case Study: Analyzing Router Firmware

We applied both static and dynamic analysis techniques to analyze the firmware of 10 popular home routers. Our analysis revealed several common vulnerabilities, including:

1. Hard-coded credentials
2. Command injection vulnerabilities
3. Buffer overflows
4. Insecure update mechanisms

## Challenges and Future Directions

### Challenges

1. **Diversity of Architectures**: IoT devices use a wide range of processors and architectures.
2. **Proprietary Components**: Many devices include closed-source components.
3. **Resource Constraints**: Limited processing power and memory affect analysis techniques.

### Future Directions

1. **Automated Analysis Tools**: Developing tools specifically for IoT firmware analysis.
2. **Machine Learning Approaches**: Using ML to identify patterns indicative of vulnerabilities.
3. **Standardization**: Promoting common formats and interfaces for firmware analysis.

## Conclusion

Firmware analysis is essential for securing IoT devices. A combination of static and dynamic techniques provides the most comprehensive approach to identifying vulnerabilities. As IoT continues to grow, developing more efficient and automated analysis techniques will be crucial.

## References

1. Costin, A., Zaddach, J., Francillon, A., & Balzarotti, D. (2014). A Large-Scale Analysis of the Security of Embedded Firmwares.
2. Shoshitaishvili, Y., Wang, R., Hauser, C., Kruegel, C., & Vigna, G. (2015). Firmalice - Automatic Detection of Authentication Bypass Vulnerabilities in Binary Firmware.
3. Hernandez, G., Arias, O., Buentello, D., & Jin, Y. (2014). Smart Nest Thermostat: A Smart Spy in Your Home.
`

    fs.writeFileSync(path.join(researchDir, "firmware-analysis-techniques-for-iot-security.md"), samplePaper2)
    console.log("Created second sample research paper")
  } catch (error) {
    console.error("Failed to create research markdown directory:", error)
  }
} else {
  console.log("Research markdown directory already exists:", researchDir)
}
