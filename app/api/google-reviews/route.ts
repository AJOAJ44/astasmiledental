import { NextResponse } from 'next/server';

const PLACE_ID = '0x3e5f6bcde948ef29:0x89a74d042f36dae9';

export async function GET() {
  const apiKey = process.env.GOOGLE_PLACES_API_KEY;

  if (!apiKey) {
    return NextResponse.json({
      rating: 4.9,
      totalRatings: 42000,
      reviews: [
        { author_name: 'Sarah Jenkins', rating: 5, text: '"The high-tech approach at Asta Smile completely changed my perspective on dental visits. My veneers look incredibly natural."', relative_time_description: '2 months ago' },
        { author_name: 'David Miller', rating: 5, text: '"I came in for emergency care and was blown away by the efficiency. The team used 3D imaging to show me exactly what was happening."', relative_time_description: '1 month ago' },
        { author_name: 'Elena Rodriguez', rating: 5, text: '"Best dental experience I\'ve ever had. The clinic feels more like a high-end spa than a dentist\'s office."', relative_time_description: '3 weeks ago' },
        { author_name: 'Marcus Thorne', rating: 5, text: '"The precision and attention to detail during my implant procedure were remarkable. Asta Smile truly lives up to its name."', relative_time_description: '1 week ago' },
        { author_name: 'Sophie Chen', rating: 5, text: '"Invisalign with Asta Smile was such a smooth journey. Every appointment was on time."', relative_time_description: '2 weeks ago' },
      ],
      isMock: true,
    });
  }

  try {
    const url = `https://maps.googleapis.com/maps/api/place/details/json?place_id=${PLACE_ID}&fields=rating,user_ratings_total,reviews&key=${apiKey}`;
    const res = await fetch(url);
    const data = await res.json();

    if (data.status !== 'OK') {
      return NextResponse.json({ error: data.status }, { status: 400 });
    }

    return NextResponse.json({
      rating: data.result.rating,
      totalRatings: data.result.user_ratings_total,
      reviews: data.result.reviews?.slice(0, 8) || [],
      isMock: false,
    });
  } catch {
    return NextResponse.json({ error: 'Failed to fetch reviews' }, { status: 500 });
  }
}
