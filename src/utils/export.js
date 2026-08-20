import { jsPDF } from 'jspdf'

function csvCell(value) {
  return `"${String(value ?? '').replaceAll('"', '""')}"`
}

export function exportCsv(filename, columns, rows) {
  const content = [
    columns.map((column) => csvCell(column.label)).join(','),
    ...rows.map((row) => columns.map((column) => csvCell(row[column.key])).join(',')),
  ].join('\n')
  const blob = new Blob([content], { type: 'text/csv;charset=utf-8;' })
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.download = `${filename}.csv`
  link.click()
  URL.revokeObjectURL(url)
}

export function exportPdf(title, columns, rows) {
  const pdf = new jsPDF({ orientation: 'landscape' })
  pdf.setFontSize(16)
  pdf.text(title, 14, 16)
  pdf.setFontSize(9)
  const widths = 265 / columns.length
  let y = 28
  const writeRow = (values, bold = false) => {
    if (y > 190) {
      pdf.addPage()
      y = 16
    }
    pdf.setFont('helvetica', bold ? 'bold' : 'normal')
    values.forEach((value, index) => {
      const text = pdf.splitTextToSize(String(value ?? ''), widths - 4)[0] || ''
      pdf.text(text, 14 + index * widths, y)
    })
    y += 8
  }
  writeRow(columns.map((column) => column.label), true)
  rows.forEach((row) => writeRow(columns.map((column) => row[column.key])))
  pdf.save(`${title.toLowerCase().replaceAll(' ', '-')}.pdf`)
}
