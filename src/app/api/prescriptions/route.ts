import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const patientId = searchParams.get('patientId')
    const doctorId = searchParams.get('doctorId')

    let prescriptions

    if (patientId) {
      prescriptions = await db.prescription.findMany({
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
          createdAt: 'desc',
        },
      })
    } else if (doctorId) {
      prescriptions = await db.prescription.findMany({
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
          createdAt: 'desc',
        },
      })
    } else {
      prescriptions = await db.prescription.findMany({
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
          createdAt: 'desc',
        },
      })
    }

    return NextResponse.json(prescriptions)
  } catch (error) {
    console.error('Error fetching prescriptions:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    const { patientId, doctorId, medication, dosage, frequency, duration, instructions } = await request.json()

    const prescription = await db.prescription.create({
      data: {
        patientId,
        doctorId,
        medication,
        dosage,
        frequency,
        duration,
        instructions,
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

    return NextResponse.json(prescription)
  } catch (error) {
    console.error('Error creating prescription:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}