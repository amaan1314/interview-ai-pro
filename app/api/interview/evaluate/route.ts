import { NextRequest, NextResponse } from 'next/server';
import { evaluateInterview } from '@/lib/gemini';
import { CandidateSetup, InterviewAnswer } from '@/lib/types';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { candidate, answers }: { candidate: CandidateSetup; answers: InterviewAnswer[] } = body;

    if (!candidate || !answers || answers.length === 0) {
      return NextResponse.json({ error: 'Invalid request body' }, { status: 400 });
    }

    const evaluation = await evaluateInterview(candidate, answers);
    return NextResponse.json({ evaluation });
  } catch (error) {
    console.error('Error evaluating interview:', error);
    return NextResponse.json({ error: 'Failed to evaluate interview' }, { status: 500 });
  }
}
