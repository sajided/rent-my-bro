Project Name: Rent-A-Bro (Viral Prank MVP) Version: 1.1 (Email-Only Edition) Status: Ready for Dev

1. Executive Summary
The Vision: To create a single-page, high-impact web experience that markets [Friend’s Name] as a "luxury rental companion" for platonic events. The Vibe: Satirical, premium e-commerce. Key Change: The system is stateless. No user accounts or database. All interactions are handled via direct email notifications to the admin for manual processing.

2. Target Audience
Primary: University students/local young adults.

Secondary: Social media lurkers sharing the joke.

3. Core Features & Functional Requirements
3.1 The "Hero" Landing

Visuals: High-res cinematic photos of "The Bro."

Copy: Satirical luxury marketing ("99% Boyfriend material. 1% Lactose intolerant.").

CTA: "Check Availability" (Scrolls to form).

3.2 The Spec Sheet (Profile Page)

Data Fields:

Model Year: (Birth year).

Height: (Metric & Pizza units).

Key Skills: (e.g., "Jar Opening: Elite").

Known Bugs: (e.g., "Sings off-key").

Social Proof: Static carousel of funny/fake testimonials.

3.3 The Booking System (Email-Based)

Mechanism: A simple contact form labeled as a "Booking Request."

Input Fields:

Name: (Text)

Instagram/Social Handle: (Text - Crucial for Vetting)

Requested Date/Time: (Date Picker or Text)

Package Selection: (Dropdown: Coffee Vent, Fake Boyfriend, IG Photographer)

The Pitch: "Why do you deserve him?" (Text Area)

Submission Logic:

On click, the system validates inputs.

Triggers a server-side API call to send an email.

User Feedback: Displays a success modal: "Request Received. We will stalk your Instagram and email you back if you are cool."

3.4 Safety & Workflow (The "Human Firewall")

Vetting Process (Manual):

Admin receives email with Applicant details.

Admin manually checks the provided Instagram handle.

Accept: Admin replies via email to coordinate time/location.

Reject: Admin ignores the email or sends a polite decline.

Safety Policy:

"No-Creep" Checkbox: User must check: "I understand this is strictly platonic and public."

Live Location: (Operational Protocol) The Bro shares live location on WhatsApp with Admin during the date.

4. Technical Architecture
Frontend (Client)

Framework: Next.js (App Router).

Styling: Tailwind CSS.

State: React useState for form handling.

Backend (Serverless)

Architecture: Stateless (No Database).

API Route: A single Next.js API route (/api/book) to handle the POST request.

Email Service: Resend (Recommended) or Nodemailer.

Trigger: Sends 1 email to Admin (You) + Friend containing the form JSON payload.

Data Flow

User Submit -> 2. Next.js API Route -> 3. Resend API -> 4. Admin Gmail Inbox.

5. Non-Functional Requirements
Security: Rate limiting on the API route (prevent spam bots from flooding your inbox).

Mobile First: Design must look native on mobile browsers.