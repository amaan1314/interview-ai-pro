import { GoogleGenerativeAI } from '@google/generative-ai';
import { CandidateSetup, InterviewQuestion, InterviewAnswer, InterviewEvaluation } from './types';

// ===== Mock Data Fallback =====

const MOCK_QUESTIONS_BY_ROLE: Record<string, InterviewQuestion[]> = {
  'Data Scientist': [
    { id: 1, question: "Explain the difference between supervised and unsupervised learning. Can you give real-world examples of each?", category: "Technical Knowledge" },
    { id: 2, question: "How would you handle a highly imbalanced dataset where the minority class is critically important?", category: "Problem Solving" },
    { id: 3, question: "Walk me through your approach to feature engineering for a churn prediction model.", category: "Domain Knowledge" },
    { id: 4, question: "Explain the bias-variance tradeoff and how you would diagnose each in a model you've built.", category: "Technical Knowledge" },
    { id: 5, question: "Tell me about a data science project you led. What was your greatest technical challenge and how did you solve it?", category: "Communication" },
  ],
  'Data Analyst': [
    { id: 1, question: "How would you design a dashboard to track key business metrics for an e-commerce company? What metrics would you prioritize?", category: "Domain Knowledge" },
    { id: 2, question: "A product manager asks you why user retention dropped 20% last month. Walk me through your analysis approach.", category: "Problem Solving" },
    { id: 3, question: "Explain the difference between a LEFT JOIN, RIGHT JOIN, and INNER JOIN with a practical example.", category: "Technical Knowledge" },
    { id: 4, question: "How do you communicate complex data insights to non-technical stakeholders?", category: "Communication" },
    { id: 5, question: "Describe a situation where your data analysis led to a significant business decision. What was the impact?", category: "Domain Knowledge" },
  ],
  'Software Engineer': [
    { id: 1, question: "Explain the SOLID principles. How have you applied them in a recent project?", category: "Technical Knowledge" },
    { id: 2, question: "Design a URL shortening service like bit.ly. Walk me through your system design approach.", category: "Problem Solving" },
    { id: 3, question: "How do you ensure code quality on your team? What processes and tools do you use?", category: "Domain Knowledge" },
    { id: 4, question: "Explain the CAP theorem and how it influences the design decisions you make.", category: "Technical Knowledge" },
    { id: 5, question: "Describe the most challenging bug you've ever debugged. What was your methodology?", category: "Problem Solving" },
  ],
  'Machine Learning Engineer': [
    { id: 1, question: "Explain the difference between model training, validation, and serving. How do you handle model drift in production?", category: "Technical Knowledge" },
    { id: 2, question: "How would you design an ML pipeline for a real-time recommendation system serving 10 million users?", category: "Problem Solving" },
    { id: 3, question: "What strategies do you use to optimize model inference latency in production?", category: "Technical Knowledge" },
    { id: 4, question: "Explain the challenges of deploying ML models at scale and how you've addressed them.", category: "Domain Knowledge" },
    { id: 5, question: "Walk me through how you would set up an A/B test to evaluate two competing ML models.", category: "Problem Solving" },
  ],
  'Product Analyst': [
    { id: 1, question: "How would you measure the success of a new feature launch? What metrics would you track?", category: "Domain Knowledge" },
    { id: 2, question: "Walk me through how you would design and analyze an A/B test to improve user onboarding.", category: "Problem Solving" },
    { id: 3, question: "How do you translate raw data into product insights? Give a specific example.", category: "Communication" },
    { id: 4, question: "Our DAU/MAU ratio dropped from 0.4 to 0.3 last quarter. How do you investigate this?", category: "Problem Solving" },
    { id: 5, question: "Describe how you've influenced product decisions using data. What was the outcome?", category: "Domain Knowledge" },
  ],
};

function generateMockEvaluation(
  candidate: CandidateSetup,
  answers: InterviewAnswer[]
): InterviewEvaluation {
  const avgLength = answers.reduce((sum, a) => sum + a.answer.length, 0) / answers.length;
  const baseScore = Math.min(90, Math.max(45, 60 + (avgLength / 50)));
  const variance = () => Math.floor(Math.random() * 15 - 7);

  return {
    overallScore: Math.round(baseScore),
    overallFeedback: `${candidate.fullName} demonstrated ${baseScore >= 75 ? 'strong' : 'developing'} competency across the key areas evaluated. Their responses showed ${baseScore >= 70 ? 'clear articulation of concepts' : 'a foundational understanding'} with ${baseScore >= 75 ? 'well-structured' : 'some room to improve the structure of'} answers. For a ${candidate.experienceLevel} ${candidate.targetRole} role, this performance is ${baseScore >= 75 ? 'competitive and promising' : 'a solid starting point for further development'}.`,
    hiringReadiness: baseScore >= 80 ? 'Strong Yes' : baseScore >= 70 ? 'Yes' : baseScore >= 60 ? 'Maybe' : 'No',
    hiringReadinessExplanation: `Based on the interview performance, ${candidate.fullName} ${baseScore >= 75 ? 'shows strong alignment with the role requirements' : 'demonstrates potential but would benefit from additional preparation'}.`,
    categoryScores: {
      technicalKnowledge: { name: 'Technical Knowledge', score: Math.min(100, Math.round(baseScore + variance())), maxScore: 100, feedback: 'Demonstrated solid understanding of core concepts with good depth in key technical areas.' },
      communication: { name: 'Communication', score: Math.min(100, Math.round(baseScore + variance() + 5)), maxScore: 100, feedback: 'Communicated ideas clearly with well-organized responses and appropriate technical vocabulary.' },
      confidence: { name: 'Confidence', score: Math.min(100, Math.round(baseScore + variance())), maxScore: 100, feedback: 'Showed good confidence in answering questions, with consistent engagement throughout the interview.' },
      problemSolving: { name: 'Problem Solving', score: Math.min(100, Math.round(baseScore + variance() - 3)), maxScore: 100, feedback: 'Applied structured thinking to problem decomposition with logical and methodical approach.' },
      domainKnowledge: { name: 'Domain Knowledge', score: Math.min(100, Math.round(baseScore + variance() + 3)), maxScore: 100, feedback: 'Showed relevant industry knowledge and understanding of domain-specific challenges.' },
    },
    strengths: [
      'Clear and structured communication style',
      `Strong foundational knowledge in ${candidate.skills[0] || 'core technologies'}`,
      'Logical problem-solving approach with real examples',
      'Good understanding of industry best practices',
    ],
    weaknesses: [
      'Could provide more quantitative impact metrics in examples',
      'Some answers could benefit from deeper technical detail',
      'Consider elaborating more on collaborative and team aspects',
    ],
    recommendations: [
      `Practice system design questions specific to ${candidate.targetRole} roles`,
      'Build a portfolio of end-to-end projects with measurable outcomes',
      `Deepen expertise in ${candidate.skills[1] || 'advanced technical areas'} with hands-on projects`,
      'Review recent industry trends and case studies in your domain',
    ],
    learningPath: [
      `Complete an advanced ${candidate.targetRole} certification`,
      'Build 2–3 portfolio projects with clear business impact',
      'Practice behavioral interviews using the STAR method',
      'Study system design fundamentals from "Designing Data-Intensive Applications"',
    ],
    detailedFeedback: answers.map((a, i) => ({
      questionId: a.questionId,
      question: a.question,
      answer: a.answer,
      feedback: `Your response addressed the core aspects of the question. ${i % 2 === 0 ? 'Consider adding more specific examples to strengthen your answer.' : 'Good use of concrete examples — try to quantify the impact where possible.'}`,
      score: Math.min(100, Math.round(baseScore + variance())),
    })),
  };
}

// ===== Gemini API Integration =====

let genAI: GoogleGenerativeAI | null = null;

function getGenAI(): GoogleGenerativeAI | null {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) return null;
  if (!genAI) genAI = new GoogleGenerativeAI(apiKey);
  return genAI;
}

export async function generateInterviewQuestions(
  candidate: CandidateSetup
): Promise<InterviewQuestion[]> {
  const ai = getGenAI();

  if (!ai) {
    // Use mock fallback
    const roleQuestions = MOCK_QUESTIONS_BY_ROLE[candidate.targetRole] ||
      MOCK_QUESTIONS_BY_ROLE['Software Engineer'];
    return roleQuestions;
  }

  try {
    const model = ai.getGenerativeModel({ model: 'gemini-2.0-flash' });
    const prompt = `You are an expert technical interviewer at a top tech company. Generate exactly 5 challenging, role-specific interview questions for a candidate applying for a ${candidate.targetRole} position.

Candidate Details:
- Name: ${candidate.fullName}
- Role: ${candidate.targetRole}
- Experience Level: ${candidate.experienceLevel}
- Key Skills: ${candidate.skills.join(', ')}

Requirements:
- Questions must be highly relevant to ${candidate.targetRole}
- Mix of technical, behavioral, and situational questions
- Appropriate difficulty for ${candidate.experienceLevel} level
- Each question should test different competencies

Return ONLY a JSON array with this exact structure:
[
  {"id": 1, "question": "...", "category": "Technical Knowledge"},
  {"id": 2, "question": "...", "category": "Problem Solving"},
  {"id": 3, "question": "...", "category": "Domain Knowledge"},
  {"id": 4, "question": "...", "category": "Communication"},
  {"id": 5, "question": "...", "category": "Technical Knowledge"}
]

Return ONLY the JSON array, no other text.`;

    const result = await model.generateContent(prompt);
    const text = result.response.text();
    const jsonMatch = text.match(/\[[\s\S]*\]/);
    if (!jsonMatch) throw new Error('No JSON found');
    return JSON.parse(jsonMatch[0]);
  } catch {
    // Fallback to mock on error
    return MOCK_QUESTIONS_BY_ROLE[candidate.targetRole] ||
      MOCK_QUESTIONS_BY_ROLE['Software Engineer'];
  }
}

export async function evaluateInterview(
  candidate: CandidateSetup,
  answers: InterviewAnswer[]
): Promise<InterviewEvaluation> {
  const ai = getGenAI();

  if (!ai) {
    return generateMockEvaluation(candidate, answers);
  }

  try {
    const model = ai.getGenerativeModel({ model: 'gemini-2.0-flash' });

    const answersText = answers.map((a, i) =>
      `Q${i + 1} [${a.category}]: ${a.question}\nAnswer: ${a.answer}`
    ).join('\n\n');

    const prompt = `You are a senior hiring manager at a top tech company. Evaluate this interview performance for a ${candidate.targetRole} position (${candidate.experienceLevel} level).

Candidate: ${candidate.fullName}
Skills: ${candidate.skills.join(', ')}

Interview Transcript:
${answersText}

Provide a comprehensive, honest, and constructive evaluation. Return ONLY a JSON object with this EXACT structure:
{
  "overallScore": <integer 0-100>,
  "overallFeedback": "<2-3 sentence overall assessment>",
  "hiringReadiness": "<one of: Strong Yes, Yes, Maybe, No, Strong No>",
  "hiringReadinessExplanation": "<1-2 sentences>",
  "categoryScores": {
    "technicalKnowledge": {"name": "Technical Knowledge", "score": <0-100>, "maxScore": 100, "feedback": "<specific feedback>"},
    "communication": {"name": "Communication", "score": <0-100>, "maxScore": 100, "feedback": "<specific feedback>"},
    "confidence": {"name": "Confidence", "score": <0-100>, "maxScore": 100, "feedback": "<specific feedback>"},
    "problemSolving": {"name": "Problem Solving", "score": <0-100>, "maxScore": 100, "feedback": "<specific feedback>"},
    "domainKnowledge": {"name": "Domain Knowledge", "score": <0-100>, "maxScore": 100, "feedback": "<specific feedback>"}
  },
  "strengths": ["<strength 1>", "<strength 2>", "<strength 3>", "<strength 4>"],
  "weaknesses": ["<weakness 1>", "<weakness 2>", "<weakness 3>"],
  "recommendations": ["<rec 1>", "<rec 2>", "<rec 3>", "<rec 4>"],
  "learningPath": ["<step 1>", "<step 2>", "<step 3>", "<step 4>"],
  "detailedFeedback": [
    {"questionId": 1, "question": "<question>", "answer": "<answer>", "feedback": "<detailed feedback>", "score": <0-100>}
  ]
}

Return ONLY the JSON object, no other text.`;

    const result = await model.generateContent(prompt);
    const text = result.response.text();
    const jsonMatch = text.match(/\{[\s\S]*\}/);
    if (!jsonMatch) throw new Error('No JSON found');
    return JSON.parse(jsonMatch[0]);
  } catch {
    return generateMockEvaluation(candidate, answers);
  }
}
