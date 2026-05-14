import { NextResponse } from 'next/server';
import { z } from 'zod';

const contactSchema = z.object({
  fullName: z.string().min(2, 'Full name must be at least 2 characters'),
  email: z.string().email('Please enter a valid email address'),
  phone: z.string().min(10, 'Please enter a valid phone number').optional().or(z.literal('')),
  subject: z.string().min(1, 'Please select a subject').optional().or(z.literal('')),
  message: z.string().min(10, 'Message must be at least 10 characters'),
});

export async function POST(request: Request) {
  try {
    const body = await request.json();
    
    const validatedData = contactSchema.parse(body);
    
    // Here you would typically connect to a database or external service (e.g., SendGrid, Mailchimp, DB)
    // For now, we just simulate processing delay and log the validated data
    console.log('Received valid contact inquiry:', validatedData);
    
    await new Promise((resolve) => setTimeout(resolve, 800)); // Simulate network/DB latency

    return NextResponse.json({ success: true, message: 'Message received successfully.' }, { status: 200 });
  } catch (error) {
    if (error instanceof z.ZodError) {
      console.error('Validation error:', error.issues);
      return NextResponse.json({ success: false, message: 'Invalid data provided', errors: error.issues }, { status: 400 });
    }
    console.error('Error processing contact inquiry:', error);
    return NextResponse.json({ success: false, message: 'Internal server error' }, { status: 500 });
  }
}
