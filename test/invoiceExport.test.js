import test from 'node:test';
import assert from 'node:assert/strict';
import { buildExportFilename, exportInvoicesToCsv } from '../src/invoiceExport.js';

test('buildExportFilename formats UTC timestamp', () => {
  assert.equal(
    buildExportFilename('invoices', '2026-12-10T09:45:00Z'),
    'invoices-20261210-0945.csv'
  );
});

test('exportInvoicesToCsv builds header and rows', () => {
  const csv = exportInvoicesToCsv([
    { id: 'INV-1', customer: 'Alice', amount: 88.5, issuedAt: '2026-12-10T10:00:00Z' },
  ]);
  assert.equal(csv, 'id,customer,amount,issued_at\nINV-1,Alice,88.50,2026-12-10 10:00');
});
