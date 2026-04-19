# 🔱 Kartik Shete | Architectural Portfolio V2

A high-fidelity, industrial-grade digital ecosystem engineered with the MERN stack and Generative AI. This platform serves as a benchmark for modern portfolio architecture, combining modularity with premium aesthetics.

[![Live Demo](https://img.shields.io/badge/demo-live-F59E0B.svg?style=for-the-badge&logoColor=black)](https://myypoortfolio8.netlify.app)
[![Engine](https://img.shields.io/badge/Engine-Vite%20+%20React-646CFF.svg?style=for-the-badge)](https://vitejs.dev)
[![Styling](https://img.shields.io/badge/Styling-Tailwind%20CSS-38B2AC.svg?style=for-the-badge)](https://tailwindcss.com)

---

## 🏛 System Architecture

```mermaid
graph TD
    A[index.html] --> B[main.jsx]
    B --> C[App.jsx]
    C --> D[Navbar Sidebar]
    C --> E[Main Content sections]
    E --> F[Hero]
    E --> G[About]
    E --> H[Skills]
    E --> I[Projects Gallery]
    E --> J[Experience]
    E --> K[Contact]
    
    subgraph "Data Layer"
        L[data/projects.js]
        M[data/skills.js]
        N[data/experience.js]
    end
    
    I -.-> L
    H -.-> M
    J -.-> N
    
    subgraph "Styling & Motion"
        O[tailwind.config.js]
        P[index.css]
        Q[Framer Motion]
    end
    
    C --- O
    C --- P
    E --- Q
```

The application follows a **Modular Component-Based Architecture** (MCBA) designed for maximum reusability and lightning-fast render cycles.

### 1. Global State & Context
- **Modular Data flow**: Centralized `src/data` repository for all project, skill, and experience metadata, ensuring a Decoupled Content-Interface (DCI) pattern.
- **Section Tracking**: Implements **Intersection Observer API** via custom hooks to manage active link states in the sidebar without prop-drilling or expensive global state updates.

### 2. Component Hierachy
- **Layout Engine**: `App.jsx` acts as the primary orchestrator, managing the **Side-By-Side Sidebar/Main** flex-container.
- **Core Components**:
    - `Navbar`: Fixed-position sidebar with reactive state tracking.
    - `Hero`: Asynchronous Typewriter engine + High-precision CSS glow rendering.
    - `About`: Grid-based identity mapping.
    - `Projects`: State-driven filterable gallery with animated layout transitions.

### 3. Visual Engineering (The "Amber" System)
- **Glassmorphism**: Advanced usage of `backdrop-blur` and `border-opacity` to create layer depth.
- **The Obsidian Palette**: A strict black-dominant theme (#000000) optimized for OLED displays and low-light professional environments.
- **Motion Science**: Powered by `Framer Motion`, utilizing `AnimatePresence` for seamless project filtering and `whileInView` triggers for entrance stagger cycles.

---

## 🚀 Technical Specifications

### 📦 Key Dependencies
- `react-type-animation` (or manual engine): For role-based sequential typing.
- `framer-motion`: Orchestrating complex entrance/exit physics.
- `react-icons/fi`: Feather-light icons for minimal bundle size.

### 🛠 Optimization Strategies
- **Lazy Loading**: (Optional/Planned) Component-level splitting to reduce First Contentful Paint (FCP).
- **Asset Pipelining**: Usage of `vite-plugin-image` (planned) for WebP conversion and responsive scaling.
- **Tailwind JIT**: Just-In-Time compiler utilized for zero-bloat CSS delivery.

---

## 🌾 Featured: AgroSense AI Integration

The portfolio highlights **AgroSense AI**, a specialized intelligence platform for Maharashtra farmers. 
- **Oversupply Detection**: Predictive modeling for crop distribution.
- **Market Intelligence**: Live pricing and government scheme data fetching.
- **Tech Stack**: Integrated directly into the portfolio's filterable gallery as a Tier-1 project.

---

## 🛠 Setup & Development

```bash
# Clone the Core
git clone https://github.com/kartik-shete/portfolio-v2.git

# Initialize Dependencies
npm install

# Secure the Environment
cp .env.example .env

# Launch Engineering Environment
npm run dev
```

---

**Developed with Precision by Kartik Shete**  
*Building the future of human-AI digital interfaces.*
