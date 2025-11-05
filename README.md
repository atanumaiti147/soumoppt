# AI-Driven Customer Churn Prevention Engine (AI DCCPE)

## Overview

This is a Next.js application that serves as an AI-powered tool to proactively identify and retain high-value customers at risk of cancellation, directly boosting Annual Recurring Revenue (ARR). It uses generative AI to analyze customer data, predict churn risk, and suggest personalized retention strategies.

The application provides an interactive dashboard for customer success managers to monitor customer health, identify churn risks, and take action based on AI-driven recommendations.

## Key Features

*   **Customer Risk Profiling**: Leverages AI to analyze various customer data points (e.g., login frequency, feature adoption, support ticket volume) and assign a quantifiable churn risk score.
*   **AI-Powered Retention Strategies**: Generates tailored, actionable retention strategies for at-risk customers based on their specific profile and risk level.
*   **Interactive Dashboard**: Visualizes key metrics like Monthly Recurring Revenue (MRR), Value at Risk (VAR), and retention success rates through charts and cards.
*   **Presentation Mode**: Allows users to navigate through key dashboard components (Stats, Charts, Customer Table) in a slide-like format for easy presentation.
*   **Modern Tech Stack**: Built with the latest web technologies for a fast, reliable, and scalable user experience.

## Tech Stack

*   **Framework**: [Next.js](https://nextjs.org/) (with App Router)
*   **AI Integration**: [Google's Genkit](https://firebase.google.com/docs/genkit) for building and managing AI flows.
*   **UI**: [React](https://react.dev/) & [TypeScript](https://www.typescriptlang.org/)
*   **Styling**: [Tailwind CSS](https://tailwindcss.com/) & [ShadCN UI](https://ui.shadcn.com/) for a modern, component-based design system.
*   **Icons**: [Lucide React](https://lucide.dev/guide/packages/lucide-react) for a clean and consistent icon set.

## Getting Started

Follow these instructions to get a copy of the project up and running on your local machine for development and testing purposes.

### Prerequisites

*   Node.js (v18 or later recommended)
*   npm, yarn, or pnpm

### Environment Variables

Before running the application, you need to set up your environment variables. Create a `.env` file in the root of the project and add your Google AI API key:

```
GEMINI_API_KEY=your_google_ai_api_key_here
```

You can obtain an API key from [Google AI Studio](https://aistudio.google.com/app/apikey).

### Installation

1.  Clone the repository:
    ```sh
    git clone <your-repository-url>
    cd <your-repository-name>
    ```

2.  Install NPM packages:
    ```sh
    npm install
    ```

### Running the Application

1.  **Start the Genkit development server**:
    This command starts the Genkit flows and makes them available for your Next.js application.
    ```sh
    npm run genkit:watch
    ```

2.  **Start the Next.js development server**:
    In a separate terminal, run the following command:
    ```sh
    npm run dev
    ```

Open [http://localhost:9002](http://localhost:9002) with your browser to see the result. You can start editing the page by modifying `src/app/page.tsx`. The page auto-updates as you edit the file.
