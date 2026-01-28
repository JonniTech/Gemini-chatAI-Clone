# Gemini Clone

<div align="center">

![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-B73BFE?style=for-the-badge&logo=vite&logoColor=FFD62E)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)
![Framer Motion](https://img.shields.io/badge/Framer_Motion-black?style=for-the-badge&logo=framer&logoColor=blue)

<br />

**A state-of-the-art AI assistant clone delivering a premium, authentic Gemini experience.**
<br />
Developed by **NYAGANYA** • Sponsored by **TERVUX** • Powered by **GLM 4.7 Flash**

</div>

<br />

## Project Preview

<div align="center">
  <img src="src/assets/gemini_clone_ui.png" alt="Gemini Clone UI" width="100%" style="border-radius: 10px; box-shadow: 0 0 20px rgba(0,0,0,0.2);" />
</div>

<br />

<br />

## The Problem & The Solution

### The Problem
Developers often struggle to build **high-fidelity, production-grade AI interfaces** that feel "premium." While simple chatbots are easy to create, capturing the **authentic ease-of-use, smooth animations, and complex state management** (streaming responses, history, responsive sidebars) of top-tier AI platforms like Gemini requires significant engineering effort. Furthermore, high-quality open-source references for such sophisticated UI/UX patterns are rare.

### The Solution
**Gemini Clone** bridges this gap by providing a **pixel-perfect, open-source recreation** of the modern Gemini interface. It solves the complexity of:
*   **State Management**: Handling real-time streaming tokens and optimistic UI updates seamlessly.
*   **Aesthetics**: Implementing glassmorphism, fluid gradients, and dynamic theming without compromising performance.
*   **Feature Parity**: delivering a complete experience with persistent chat history, authentic "thinking" animations, and mobile-first responsiveness.
This project serves as both a **functional AI assistant** and a **comprehensive reference architecture** for building next-generation AI web apps.

<br />

## Key Features

### Advanced AI Integration
*   **Real-time Intelligence**: Powered by GLM 4.7 Flash API for lightning-fast, coherent responses.
*   **Simulated Thought Process**: Features a beautiful animated "Thinking Indicator" that simulates the AI's cognitive steps (Connecting, Analyzing, Generating).
*   **Context Awareness**: Maintains conversation history for seamless follow-up questions.

### Premium UI/UX Design
*   **Glassmorphism Effects**: Modern translucent sidebars and headers using `backdrop-blur`.
*   **Dynamic Gradients**: Signature "Gemini" gradients (Blue → Purple → Pink) used for avatars, brands, and active states.
*   **Smooth Animations**: Powered by `framer-motion` for fluid entrance effects, transitions, and interactions.
*   **Responsive Layout**: Fully adaptive design that looks stunning on mobile, tablet, and desktop (`sm:` breakpoints optimized).

### Rich Chat Experience
*   **Markdown Support**: Full rendering of markdown with proper headers, lists, and tables.
*   **Code Highlighting**: Syntax highlighting for code blocks with a one-click "Copy" feature.
*   **History Management**: Dedicated sidebar usage `zustand` to persist conversation history locally.

### Secure & Scalable
*   **Authentication**: Integrated **Clerk** authentication flow (Sign In / Sign Up) for secure user access.
*   **Protected Routes**: Chat and Feature pages are fully protected from unauthorized access.
*   **State Management**: Robust global state handling using **Zustand** with persistence middleware.

<br />

## Technology Stack

| Category | Technologies |
|----------|-------------|
| **Frontend Framework** | ![React](https://img.shields.io/badge/-React_18-61DAFB?logo=react&logoColor=black) |
| **Language** | ![TypeScript](https://img.shields.io/badge/-TypeScript-3178C6?logo=typescript&logoColor=white) |
| **Styling** | ![Tailwind](https://img.shields.io/badge/-TailwindCSS-38B2AC?logo=tailwindcss&logoColor=white) `lucide-react` `react-icons` |
| **Build Tool** | ![Vite](https://img.shields.io/badge/-Vite-646CFF?logo=vite&logoColor=white) |
| **State Management** | ![Zustand](https://img.shields.io/badge/-Zustand-orange?logo=react) |
| **Animations** | ![Framer Motion](https://img.shields.io/badge/-Framer_Motion-white?logo=framer&logoColor=black) |
| **Authentication** | ![Clerk](https://img.shields.io/badge/-Clerk-6C47FF?logo=clerk&logoColor=white) |

<br />

## System Architecture

```mermaid
graph TD
    User[User Client] -->|Auth Request| Clerk[Clerk Auth]
    User -->|Chat Request| App[Gemini Clone App]
    
    subgraph Frontend [Single Page Application]
        App --> Router[React Router]
        Router --> Layout[Main Layout]
        Layout --> Sidebar[Sidebar Component]
        Layout --> Chat[Chat Interface]
        
        Chat --> Store[Zustand Store]
        Chat --> Markdown[Markdown Renderer]
        Chat --> API[Gemini API Service]
    end
    
    API -->|API Call| GLM[GLM 4.7 Flash Interface]
    Store -->|Persist| Storage[Local Storage]
    
    style User fill:#1e293b,stroke:#94a3b8,stroke-width:2px,color:#fff
    style Frontend fill:#172554,stroke:#60a5fa,stroke-width:2px,color:#fff
    style GLM fill:#581c87,stroke:#c084fc,stroke-width:2px,color:#fff
```

<br />

## Getting Started

Follow these steps to set up the project locally.

### Prerequisites
*   Node.js > 18.0.0
*   npm or yarn

### Installation

1.  **Clone the repository**
    ```bash
    git clone https://github.com/JonniTech/Gemini-chatAI-Clone.git
    cd Gemini-chatAI-Clone
    ```

2.  **Install dependencies**
    ```bash
    npm install
    ```

3.  **Environment Setup**
    Create a `.env` file in the root directory:
    ```env
    VITE_CLERK_PUBLISHABLE_KEY=pk_test_...
    VITE_ZAI_API_KEY=your_api_key_here
    ```

4.  **Run Development Server**
    ```bash
    npm run dev
    ```

<br />

## Project Structure

```bash
src/
├── assets/          # Static assets (images, logos)
├── components/      # Reusable UI components
│   ├── ui/          # Shadcn/Base UI elements
│   ├── ChatInput.tsx
│   ├── ChatMessage.tsx
│   └── ...
├── hooks/           # Custom React hooks (useTheme)
├── lib/             # Utilities and API service config
├── pages/           # Page components (Home, Chat, Auth)
├── store/           # Global state (Zustand)
└── types/           # TypeScript definitions
```

<br />

## Contributing

Contributions are what make the open source community such an amazing place to learn, inspire, and create. Any contributions you make are **greatly appreciated**.

1.  Fork the Project
2.  Create your Feature Branch (`git checkout -b feature/AmazingFeature`)
3.  Commit your Changes (`git commit -m 'Add some AmazingFeature'`)
4.  Push to the Branch (`git push origin feature/AmazingFeature`)
5.  Open a Pull Request

<br />

## License

Distributed under the MIT License. See `LICENSE` for more information.

<br />

<div align="center">
  <p>Sponsored by</p>
  <a href="https://tervux.vercel.app" style="text-decoration: none;">
    <h3 style="background: linear-gradient(to right, #d946ef, #5E429C); -webkit-background-clip: text; -webkit-text-fill-color: transparent; font-size: 24px; font-weight: 900; letter-spacing: -0.05em; font-style: italic; font-family: system-ui, -apple-system, sans-serif;">TERVUX</h3>
  </a>
</div>
