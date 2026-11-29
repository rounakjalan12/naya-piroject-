import {NextResponse} from 'next/server'
import {createPDF} from './pdf-generator'

export const dynamic = 'force-dynamic'

export async function GET() {
  try {
    const pdfBuffer = await createPDF()
    return new NextResponse(pdfBuffer as unknown as BodyInit, {
      headers: {
        'Content-Type': 'application/pdf',
        'Content-Disposition': 'attachment; filename=hermes_report.pdf',
      },
    })
  } catch (error) {
    return NextResponse.json({ error: 'Failed to generate PDF' }, { status: 500 })
  }
}
