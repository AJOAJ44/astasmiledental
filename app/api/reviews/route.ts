import { NextResponse } from 'next/server';
import { z } from 'zod';

const reviewSchema = z.object({
  name: z.string().min(2, 'Full name must be at least 2 characters'),
  treatment: z.string().min(1, 'Please select a procedure'),
  review: z.string().min(10, 'Review must be at least 10 characters'),
  rating: z.coerce.number().min(1, 'Please select a rating').max(5),
});

export async function POST(request: Request) {
  try {
    const body = await request.json();
    
    const validatedData = reviewSchema.parse(body);
    
    // Here you would typically save the review to a database
    console.log('Received valid new review:', validatedData);
    
    await new Promise((resolve) => setTimeout(resolve, 800)); // Simulate network/DB latency

    return NextResponse.json({ success: true, message: 'Review submitted successfully.' }, { status: 200 });
  } catch (error) {
    if (error instanceof z.ZodError) {
      console.error('Validation error:', error.issues);
      return NextResponse.json({ success: false, message: 'Invalid data provided', errors: error.issues }, { status: 400 });
    }
    console.error('Error processing review submission:', error);
    return NextResponse.json({ success: false, message: 'Internal server error' }, { status: 500 });
  }
}
