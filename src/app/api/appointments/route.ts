import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const patientId = searchParams.get('patientId')
    const doctorId = searchParams.get('doctorId')

    let appointments

    if (patientId) {
      appointments = await db.appointment.findMany({
        where: {
          patientId,
        },
        include: {
          patient: {
            select: {
              name: true,
              email: true,
            },
          },
          doctor: {
            select: {
              name: true,
              email: true,
            },
          },
        },
        orderBy: {
          date: 'desc',
        },
      })
    } else if (doctorId) {
      appointments = await db.appointment.findMany({
        where: {
          doctorId,
        },
        include: {
          patient: {
            select: {
              name: true,
              email: true,
            },
          },
          doctor: {
            select: {
              name: true,
              email: true,
            },
          },
        },
        orderBy: {
          date: 'desc',
        },
      })
    } else {
      appointments = await db.appointment.findMany({
        include: {
          patient: {
            select: {
              name: true,
              email: true,
            },
          },
          doctor: {
            select: {
              name: true,
              email: true,
            },
          },
        },
        orderBy: {
          date: 'desc',
        },
      })
    }

    return NextResponse.json(appointments)
  } catch (error) {
    console.error('Error fetching appointments:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    const { patientId, doctorId, date, time, reason, notes } = await request.json()

    const appointment = await db.appointment.create({
      data: {
        patientId,
        doctorId,
        date: new Date(date),
        time,
        reason,
        notes,
      },
      include: {
        patient: {
          select: {
            name: true,
            email: true,
          },
        },
        doctor: {
          select: {
            name: true,
            email: true,
          },
        },
      },
    })

    return NextResponse.json(appointment)
  } catch (error) {
    console.error('Error creating appointment:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}