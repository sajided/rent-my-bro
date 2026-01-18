import { NextResponse } from 'next/server';
import { Resend } from 'resend';

// Initialize Resend with API Key
const resend = new Resend(process.env.RESEND_API_KEY);
const ADMIN_EMAIL = process.env.ADMIN_EMAIL || 'your-email@example.com';

// Simple in-memory rate limit (not persistent across serverless warm-ups, but basic protection)
const rateLimit = new Map();
const RATE_LIMIT_WINDOW = 60 * 1000; // 1 minute
const MAX_REQUESTS = 3; // 3 requests per minute per IP

export async function POST(request: Request) {
  try {
    // 1. Rate Limiting Logic
    const ip = request.headers.get('x-forwarded-for') || 'unknown';
    const now = Date.now();
    const userRequests = rateLimit.get(ip) || [];
    
    // Filter out old requests
    const recentRequests = userRequests.filter((time: number) => now - time < RATE_LIMIT_WINDOW);
    
    if (recentRequests.length >= MAX_REQUESTS) {
      return NextResponse.json(
        { message: 'Too many requests. Please cool down.' },
        { status: 429 }
      );
    }
    
    // Update rate limit
    rateLimit.set(ip, [...recentRequests, now]);

    // 2. Parse Body
    const body = await request.json();
    const { name, handle, date, package: pkg, pitch, noCreep } = body;

    // 3. Validation
    if (!name || !handle || !date || !pkg || !pitch || !noCreep) {
      return NextResponse.json(
        { message: 'Missing required fields.' },
        { status: 400 }
      );
    }

    if (!process.env.RESEND_API_KEY) {
      console.error('Missing RESEND_API_KEY');
      // Simulate success in dev if no key
      return NextResponse.json({ success: true, message: 'Simulated email sent (No API Key)' });
    }

    // 4. Send Email
    const { data, error } = await resend.emails.send({
      from: 'Rent-A-Bro <onboarding@resend.dev>', // Update this if you have a custom domain
      to: [ADMIN_EMAIL],
      subject: `New Bro Request: ${name} (${pkg})`,
      html: `
        <h1>New Booking Request</h1>
        <p><strong>Name:</strong> ${name}</p>
        <p><strong>Handle:</strong> <a href="https://instagram.com/${handle.replace('@', '')}">${handle}</a></p>
        <p><strong>Date:</strong> ${new Date(date).toLocaleString()}</p>
        <p><strong>Package:</strong> ${pkg}</p>
        <p><strong>Pitch:</strong></p>
        <blockquote style="background: #f9f9f9; padding: 10px; border-left: 5px solid #ccc;">
          ${pitch}
        </blockquote>
        <p><strong>Safety Check Passed:</strong> ${noCreep ? 'Yes' : 'No'}</p>
      `,
    });

    if (error) {
      console.error('Resend Error:', error);
      return NextResponse.json(
        { message: 'Failed to send email. Try again later.' },
        { status: 500 }
      );
    }

    return NextResponse.json({ success: true, data });
  } catch (error) {
    console.error('Server Error:', error);
    return NextResponse.json(
      { message: 'Internal Server Error' },
      { status: 500 }
    );
  }
}
