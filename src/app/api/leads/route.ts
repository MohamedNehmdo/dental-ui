import { NextRequest, NextResponse } from "next/server";

export type LeadInput = {
  firstName: string;
  email: string;
  goal?: string;
  sensitivity?: string;
  timeline?: string;
};

const leads: LeadInput[] = [];

export async function POST(request: NextRequest) {
  try {
    const body = (await request.json()) as LeadInput;

    if (!body.firstName || !body.email) {
      return NextResponse.json(
        { error: "Missing required fields: firstName, email" },
        { status: 400 }
      );
    }

    const lead = {
      ...body,
      id: `lead-${Date.now()}`,
      createdAt: new Date().toISOString(),
    };

    leads.push(lead);

    // In production: save to your CRM, email service, etc.

    return NextResponse.json({
      success: true,
      id: lead.id,
      message: "Thanks! Check your email for your personalized plan and voucher.",
    });
  } catch (e) {
    console.error("Lead error:", e);
    return NextResponse.json({ error: "Failed to submit" }, { status: 500 });
  }
}

export async function GET() {
  return NextResponse.json({ leads, count: leads.length });
}
