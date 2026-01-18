# Rent-A-Bro

A satirical "luxury rental" experience built with Next.js 15, Tailwind CSS 4, and Resend.

## Getting Started

1.  **Install Dependencies:**
    ```bash
    npm install
    ```

2.  **Environment Setup:**
    Create a `.env.local` file in the root directory with the following variables:
    ```env
    RESEND_API_KEY=re_your_resend_api_key_here
    ADMIN_EMAIL=your_email@example.com
    ```
    *Note: Get your API key from [Resend](https://resend.com).*

3.  **Run Development Server:**
    ```bash
    npm run dev
    ```

4.  **Open Browser:**
    Navigate to [http://localhost:3000](http://localhost:3000).

## Customization

-   **Hero Image:** Replace the placeholder in `app/components/Hero.tsx` or add an image to `public/`.
-   **Content:** Edit `app/components/SpecSheet.tsx` to update the "specs" and testimonials.
