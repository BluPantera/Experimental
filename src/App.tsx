import { useState } from 'react'
import './App.css'

interface LineItem {
  id: string
  description: string
  quantity: number
  rate: number
}

interface InvoiceData {
  invoiceNumber: string
  date: string
  dueDate: string
  companyName: string
  companyAddress: string
  companyEmail: string
  clientName: string
  clientAddress: string
  clientEmail: string
  items: LineItem[]
  taxRate: number
  notes: string
}

function App() {
  const [invoice, setInvoice] = useState<InvoiceData>({
    invoiceNumber: 'INV-001',
    date: new Date().toISOString().split('T')[0],
    dueDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
    companyName: 'Your Company',
    companyAddress: '123 Business St\nCity, State 12345',
    companyEmail: 'you@company.com',
    clientName: 'Client Name',
    clientAddress: '456 Client Ave\nClient City, State 67890',
    clientEmail: 'client@example.com',
    items: [
      { id: '1', description: 'Web Development', quantity: 10, rate: 100 }
    ],
    taxRate: 10,
    notes: 'Thank you for your business!'
  })

  const updateField = (field: keyof InvoiceData, value: string | number) => {
    setInvoice(prev => ({ ...prev, [field]: value }))
  }

  const updateItem = (id: string, field: keyof LineItem, value: string | number) => {
    setInvoice(prev => ({
      ...prev,
      items: prev.items.map(item => 
        item.id === id ? { ...item, [field]: value } : item
      )
    }))
  }

  const addItem = () => {
    setInvoice(prev => ({
      ...prev,
      items: [...prev.items, { 
        id: Date.now().toString(), 
        description: '', 
        quantity: 1, 
        rate: 0 
      }]
    }))
  }

  const removeItem = (id: string) => {
    setInvoice(prev => ({
      ...prev,
      items: prev.items.filter(item => item.id !== id)
    }))
  }

  const subtotal = invoice.items.reduce((sum, item) => sum + (item.quantity * item.rate), 0)
  const taxAmount = subtotal * (invoice.taxRate / 100)
  const total = subtotal + taxAmount

  const handlePrint = () => {
    window.print()
  }

  return (
    <div className="app">
      <div className="editor">
        <h2>📝 Edit Invoice</h2>
        
        <section className="form-section">
          <h3>Invoice Details</h3>
          <div className="form-row">
            <label>
              Invoice #
              <input 
                type="text" 
                value={invoice.invoiceNumber}
                onChange={e => updateField('invoiceNumber', e.target.value)}
              />
            </label>
            <label>
              Date
              <input 
                type="date" 
                value={invoice.date}
                onChange={e => updateField('date', e.target.value)}
              />
            </label>
            <label>
              Due Date
              <input 
                type="date" 
                value={invoice.dueDate}
                onChange={e => updateField('dueDate', e.target.value)}
              />
            </label>
          </div>
        </section>

        <section className="form-section">
          <h3>Your Company</h3>
          <label>
            Company Name
            <input 
              type="text" 
              value={invoice.companyName}
              onChange={e => updateField('companyName', e.target.value)}
            />
          </label>
          <label>
            Address
            <textarea 
              value={invoice.companyAddress}
              onChange={e => updateField('companyAddress', e.target.value)}
              rows={3}
            />
          </label>
          <label>
            Email
            <input 
              type="email" 
              value={invoice.companyEmail}
              onChange={e => updateField('companyEmail', e.target.value)}
            />
          </label>
        </section>

        <section className="form-section">
          <h3>Bill To</h3>
          <label>
            Client Name
            <input 
              type="text" 
              value={invoice.clientName}
              onChange={e => updateField('clientName', e.target.value)}
            />
          </label>
          <label>
            Address
            <textarea 
              value={invoice.clientAddress}
              onChange={e => updateField('clientAddress', e.target.value)}
              rows={3}
            />
          </label>
          <label>
            Email
            <input 
              type="email" 
              value={invoice.clientEmail}
              onChange={e => updateField('clientEmail', e.target.value)}
            />
          </label>
        </section>

        <section className="form-section">
          <h3>Line Items</h3>
          {invoice.items.map((item, index) => (
            <div key={item.id} className="item-row">
              <input
                type="text"
                placeholder="Description"
                value={item.description}
                onChange={e => updateItem(item.id, 'description', e.target.value)}
              />
              <input
                type="number"
                placeholder="Qty"
                value={item.quantity}
                onChange={e => updateItem(item.id, 'quantity', parseFloat(e.target.value) || 0)}
                min="0"
                step="0.01"
              />
              <input
                type="number"
                placeholder="Rate"
                value={item.rate}
                onChange={e => updateItem(item.id, 'rate', parseFloat(e.target.value) || 0)}
                min="0"
                step="0.01"
              />
              <span className="item-total">${(item.quantity * item.rate).toFixed(2)}</span>
              <button 
                className="btn-remove"
                onClick={() => removeItem(item.id)}
                disabled={invoice.items.length === 1}
              >
                ×
              </button>
            </div>
          ))}
          <button className="btn-add" onClick={addItem}>+ Add Item</button>
        </section>

        <section className="form-section">
          <h3>Tax & Notes</h3>
          <label>
            Tax Rate (%)
            <input 
              type="number" 
              value={invoice.taxRate}
              onChange={e => updateField('taxRate', parseFloat(e.target.value) || 0)}
              min="0"
              step="0.01"
            />
          </label>
          <label>
            Notes
            <textarea 
              value={invoice.notes}
              onChange={e => updateField('notes', e.target.value)}
              rows={3}
            />
          </label>
        </section>

        <button className="btn-print" onClick={handlePrint}>🖨️ Print / Save PDF</button>
      </div>

      <div className="preview">
        <div className="invoice-paper">
          <header className="invoice-header">
            <div className="invoice-title">
              <h1>INVOICE</h1>
              <p className="invoice-number">{invoice.invoiceNumber}</p>
            </div>
            <div className="invoice-dates">
              <p><strong>Date:</strong> {invoice.date}</p>
              <p><strong>Due:</strong> {invoice.dueDate}</p>
            </div>
          </header>

          <div className="invoice-parties">
            <div className="company-info">
              <strong>From:</strong>
              <p className="party-name">{invoice.companyName}</p>
              <p className="party-address">{invoice.companyAddress}</p>
              <p className="party-email">{invoice.companyEmail}</p>
            </div>
            <div className="client-info">
              <strong>Bill To:</strong>
              <p className="party-name">{invoice.clientName}</p>
              <p className="party-address">{invoice.clientAddress}</p>
              <p className="party-email">{invoice.clientEmail}</p>
            </div>
          </div>

          <table className="invoice-items">
            <thead>
              <tr>
                <th>Description</th>
                <th>Qty</th>
                <th>Rate</th>
                <th>Amount</th>
              </tr>
            </thead>
            <tbody>
              {invoice.items.map(item => (
                <tr key={item.id}>
                  <td>{item.description}</td>
                  <td>{item.quantity}</td>
                  <td>${item.rate.toFixed(2)}</td>
                  <td>${(item.quantity * item.rate).toFixed(2)}</td>
                </tr>
              ))}
            </tbody>
          </table>

          <div className="invoice-summary">
            <div className="summary-row">
              <span>Subtotal:</span>
              <span>${subtotal.toFixed(2)}</span>
            </div>
            <div className="summary-row">
              <span>Tax ({invoice.taxRate}%):</span>
              <span>${taxAmount.toFixed(2)}</span>
            </div>
            <div className="summary-row total">
              <span>Total:</span>
              <span>${total.toFixed(2)}</span>
            </div>
          </div>

          {invoice.notes && (
            <div className="invoice-notes">
              <strong>Notes:</strong>
              <p>{invoice.notes}</p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default App