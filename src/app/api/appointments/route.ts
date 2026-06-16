import { NextRequest, NextResponse } from "next/server";

export type AppointmentInput = {
  firstName: string;
  lastName?: string;
  email: string;
  phone?: string;
  date: string;
  time: string;
  notes?: string;
  goal?: string;
  sensitivity?: string;
  timeline?: string;
};

// In production, save to a database (Prisma, Drizzle, Supabase, etc.)
// For now we store in memory + you could add a simple JSON file or DB later
const appointments: AppointmentInput[] = [];

export async function POST(request: NextRequest) {
  try {
    const body = (await request.json()) as AppointmentInput;

    if (!body.firstName || !body.email || !body.date || !body.time) {
      return NextResponse.json(
        { error: "Missing required fields: firstName, email, date, time" },
        { status: 400 }
      );
    }

    const appointment = {
      ...body,
      id: `apt-${Date.now()}`,
      createdAt: new Date().toISOString(),
    };

    appointments.push(appointment);

    // In production: await db.appointments.create({ data: appointment });
    // Or send to your CRM/calendar API

    return NextResponse.json({
      success: true,
      id: appointment.id,
      message: "Appointment booked successfully! We'll confirm via email.",
    });
  } catch (e) {
    console.error("Appointment error:", e);
    return NextResponse.json({ error: "Failed to book appointment" }, { status: 500 });
  }
}

export async function GET() {
  return NextResponse.json({ appointments, count: appointments.length });
}
