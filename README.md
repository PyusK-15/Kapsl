# Kapsl - Decentralized Digital Time Capsule

## 📌 Overview
Kapsl is a secure, offline-first digital time capsule application. It enables users to write personal letters and attach media, encrypting them with strict mathematical time-locks. These locked memories remain completely inaccessible until a precise, user-defined date and time.

## ⚙️ System Architecture
*   **Technology Stack:** HTML5, CSS3, Vanilla JavaScript (ES6). No heavy external frameworks were used to ensure maximum performance and a lightweight footprint.
*   **Database:** 100% Offline-First. Utilizes the browser's native `localStorage` API. No backend cloud servers or external APIs are involved, ensuring all data reads/writes occur instantaneously on the local disk.
*   **Rendering & Routing:** Client-Side Rendering (CSR) via DOM injection, with strict relative path routing for seamless deployment on static hosting environments.

## 🛡️ Security & Privacy Mechanics
*   **Zero-Cloud Environment:** By eliminating the backend server, the application removes the attack vector for standard web server breaches. User data physically never leaves the local device.
*   **Authentication Engine:** Implements a mandatory 4-digit Master PIN gatekeeper on the lock screen. Access to the vault arrays is strictly blocked unless the cryptographic token matches the local ledger.
*   **Burn After Reading Protocol:** An optional self-destruct mechanism that permanently purges the specific memory array from the local storage the exact millisecond the user views the decrypted payload.
*   **Secure Payload Sharing:** Memory objects sent to friends are stringified and encoded via Base64 before being appended as URL parameters, ensuring seamless, contained transfer without server interception.

## 🚀 Technical Challenges Overcome
*   **Resource Constraints:** Engineered the entire application to run flawlessly on an Intel Core i3 7th Gen system with a mechanical hard drive. This required hyper-optimizing the JavaScript logic to handle asynchronous millisecond countdowns and media processing (like Base64 image conversion) without lagging the system.
*   **Precision Timing:** Developed a custom chronological engine to calculate countdowns to the millisecond, integrating it with the native Web Notification API to trigger alerts at the exact moment of decryption.
