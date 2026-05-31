import { NextRequest, NextResponse } from 'next/server';
import { generateInterviewQuestions } from '@/lib/gemini';
import { CandidateSetup } from '@/lib/types';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const candidate: CandidateSetup = body.candidate;

    if (!candidate || !candidate.targetRole) {
      return NextResponse.json({ error: 'Invalid request body' }, { status: 400 });
    }

    const questions = await generateInterviewQuestions(candidate);
    return NextResponse.json({ questions });
  } catch (error) {
    console.error('Error generating questions:', error);
    return NextResponse.json({ error: 'Failed to generate questions' }, { status: 500 });
  }
}
