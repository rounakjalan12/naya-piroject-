import PDFDocument from 'pdfkit'

export async function createPDF(): Promise<Buffer> {
  return new Promise((resolve, reject) => {
    const doc = new PDFDocument({ size: 'A4', margin: 20 })
    const buffers: Buffer[] = []

    doc.fontSize(16).font('Helvetica-Bold')
    doc.text('Hermes Integration Test', { align: 'center' })
    doc.moveDown(0.5)

    doc.fontSize(11).font('Helvetica-Bold')
    doc.text('Integration Status')
    doc.moveDown(0.3)

    doc.fontSize(9).font('Helvetica')
    const statuses = [
      'GitHub: PASS',
      'Supabase: FAIL',
      'Vercel: PASS',
      'Tavily: PARTIAL',
      'Exa: PASS',
      'Firecrawl: NOT TESTED',
      'Browser Engine: PARTIAL',
    ]
    statuses.forEach(s => doc.text('• ' + s))

    doc.moveDown(0.5)
    doc.fontSize(7).font('Helvetica')
    doc.text('Build: PASS (TypeScript + Next.js)', { align: 'right' })
    doc.text('--- Report ---', { align: 'center', opacity: 0.5 }, { y: -200 })

    doc.end()
    doc.on('data', chunk => buffers.push(chunk))
    doc.on('end', () => resolve(Buffer.concat(buffers)))
    doc.on('error', reject)
  })
}
