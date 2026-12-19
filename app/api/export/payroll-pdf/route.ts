// Developed by VertexAgent.io
// Project: DirectCare Hub - Itemized Pay Stub PDF Generator Route

import { NextRequest, NextResponse } from 'next/server';
import PDFDocument from 'pdfkit-table';
import { z } from 'zod';
import { calculateBiWeeklyPayrollWithOvertime } from '@/lib/payroll/craOvertimeCalculator';

const PayrollPdfQuerySchema = z.object({
  name: z.string().trim().min(1).max(100).default('Elena Rostova (PSW)'),
  rate: z.coerce.number().finite().positive().max(500).default(28.5),
  hours: z.coerce.number().finite().min(0).max(336).default(94.0),
});

function sanitizeFilenameSegment(value: string): string {
  const cleaned = value.replace(/[^a-zA-Z0-9_-]+/g, '_').replace(/^_+|_+$/g, '');
  return (cleaned || 'Attendant').slice(0, 64);
}

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const parsed = PayrollPdfQuerySchema.safeParse({
      name: searchParams.get('name') ?? undefined,
      rate: searchParams.get('rate') ?? undefined,
      hours: searchParams.get('hours') ?? undefined,
    });

    if (!parsed.success) {
      return NextResponse.json(
        { error: 'Invalid pay stub query parameters' },
        { status: 400 }
      );
    }

    const { name: attendantName, rate: hourlyRate, hours: totalHours } = parsed.data;
    const payroll = calculateBiWeeklyPayrollWithOvertime(hourlyRate, totalHours);

    const doc = new PDFDocument({ margin: 40, size: 'A4' });
    const chunks: Buffer[] = [];

    const pdfPromise = new Promise<Buffer>((resolve, reject) => {
      doc.on('data', (chunk: Buffer) => chunks.push(chunk));
      doc.on('end', () => resolve(Buffer.concat(chunks)));
      doc.on('error', (err: Error) => reject(err));
    });

    doc.fontSize(20).text('DirectCare Hub: Bi-Weekly Itemized Pay Stub', { align: 'center' });
    doc.moveDown();
    doc.fontSize(12).text(`Attendant Name: ${attendantName}`);
    doc.text(`Pay Period: Bi-Weekly (44 hr/week ESA Threshold)`);
    doc.text(`Generated: ${new Date().toLocaleDateString()}`);
    doc.moveDown(2);

    const stubTable = {
      title: 'Itemized Earnings & CRA Statutory Deductions',
      headers: ['Description', 'Hours / Rate', 'Amount'],
      rows: [
        ['Regular Hours', `${payroll.regularHours.toFixed(2)} hrs @ $${hourlyRate.toFixed(2)}/hr`, `$${payroll.regularPay.toFixed(2)}`],
        ['Overtime Hours (1.5x)', `${payroll.overtimeHours.toFixed(2)} hrs @ $${(hourlyRate * 1.5).toFixed(2)}/hr`, `$${payroll.overtimePay.toFixed(2)}`],
        ['Gross Earnings', '-', `$${payroll.grossPay.toFixed(2)}`],
        ['Less: CPP Deduction', '-', `($${payroll.cppDeduction.toFixed(2)})`],
        ['Less: EI Deduction', '-', `($${payroll.eiDeduction.toFixed(2)})`],
        ['Less: Income Tax', '-', `($${payroll.incomeTax.toFixed(2)})`],
        ['Net Pay Transfer', '-', `$${payroll.netPay.toFixed(2)}`],
      ],
    };

    await doc.table(stubTable, {
      prepareHeader: () => doc.font('Helvetica-Bold').fontSize(10),
      prepareRow: () => doc.font('Helvetica').fontSize(9),
    });

    doc.end();
    const pdfBuffer = await pdfPromise;
    const safeName = sanitizeFilenameSegment(attendantName);

    return new NextResponse(new Uint8Array(pdfBuffer), {
      status: 200,
      headers: {
        'Content-Type': 'application/pdf',
        'Content-Disposition': `attachment; filename="PayStub_${safeName}.pdf"`,
        'X-Content-Type-Options': 'nosniff',
      },
    });
  } catch (error) {
    console.error('Payroll PDF Generation Failed:', error);
    return NextResponse.json({ error: 'Failed to generate pay stub' }, { status: 500 });
  }
}
