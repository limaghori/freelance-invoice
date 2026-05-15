
let clients = JSON.parse(localStorage.getItem('clients')) || [];
let invoices = JSON.parse(localStorage.getItem('invoices')) || [];

const invoiceForm = document.getElementById('invoice-form');
const invoiceTable = document.getElementById('invoice-list');
const clientDropdown = document.getElementById('client-select');

function populateClientDropdown() {
    if (!clientDropdown) return;
    
    if (clients.length === 0) {
        clientDropdown.innerHTML = '<option value="">No clients available. Add a client first.</option>';
        return;
    }
    
    let options = '<option value="">-- Select a Client --</option>';
    clients.forEach(client => {
        
        options += `<option value="${client.id}">${client.name}</option>`;
    });
    clientDropdown.innerHTML = options;
}

function renderInvoices() {
    if (!invoiceTable) return;
    
    if (invoices.length === 0) {
        invoiceTable.innerHTML = '<tr><td colspan="6" style="text-align: center; padding: 1rem;">No invoices found.</td></tr>';
        return;
    }

    invoiceTable.innerHTML = invoices.map(invoice => {
        const client = clients.find(c => c.id === invoice.clientId);
        const clientName = client ? client.name : "Unknown Client";
        
        return`<tr>
                <td style="padding: 0.75rem; border-bottom: 1px solid #e2e8f0;">${clientName}</td>
                <td style="padding: 0.75rem; border-bottom: 1px solid #e2e8f0;">${invoice.title}</td>
                <td style="padding: 0.75rem; border-bottom: 1px solid #e2e8f0;">$${parseFloat(invoice.amount).toFixed(2)}</td>
                <td style="padding: 0.75rem; border-bottom: 1px solid #e2e8f0;">${invoice.date}</td>
                <td style="padding: 0.75rem; border-bottom: 1px solid #e2e8f0;">
                    <button class="status-btn" data-id="${invoice.id}" style="background: ${invoice.paid ? '#22c55e' : '#ef4444'}; color: white; border: none; padding: 4px 8px; border-radius: 4px; cursor: pointer; font-weight: bold;">
                        ${invoice.paid ? 'Paid' : 'Unpaid'}
                    </button>
                </td>
                <td style="padding: 0.75rem; border-bottom: 1px solid #e2e8f0;">
                    <button class="edit-invoice-btn" data-id="${invoice.id}" style="background:#f59e0b; color:white; border:none; padding:4px 8px; border-radius:4px; cursor:pointer; margin-right: 4px;">Edit</button>
                    <button class="delete-invoice-btn" data-id="${invoice.id}" style="background:#dc2626; color:white; border:none; padding:4px 8px; border-radius:4px; cursor:pointer;">Delete</button>
                </td>
            </tr>`;
    }).join('');
}

if (invoiceForm) {
    invoiceForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const clientId = parseFloat(document.getElementById('client-select').value);
        const title = document.getElementById('title').value.trim();
        const amount = parseFloat(document.getElementById('amount').value);
        const date = document.getElementById('date').value;

        if (!clientId || !title  || isNaN(amount) || amount <= 0  ||!date) {
            alert("Please fill in all required fields with valid data.");
            return;
        }

        const newInvoice = {
            id: Date.now(),
            clientId: clientId,
            title: title,
            amount: amount,
            date: date,
            paid: false
        };

        invoices.push(newInvoice);
        localStorage.setItem('invoices', JSON.stringify(invoices));
        
        renderInvoices();
        invoiceForm.reset();
    });
}

document.addEventListener('click', (e) => {
    if (e.target.classList.contains('status-btn')) {
        const id = parseFloat(e.target.dataset.id);
        const invoice = invoices.find(i => i.id === id);
        if (invoice) {
            invoice.paid = !invoice.paid;
            localStorage.setItem('invoices', JSON.stringify(invoices));
            renderInvoices();
        }
    }

    if (e.target.classList.contains('delete-invoice-btn')) {
        const id = parseFloat(e.target.dataset.id);
        if (confirm("Are you sure you want to delete this invoice?")) {
            invoices = invoices.filter(i => i.id !== id);
            localStorage.setItem('invoices', JSON.stringify(invoices));
            renderInvoices();
        }
    }

    if (e.target.classList.contains('edit-invoice-btn')) {
        const id = parseFloat(e.target.dataset.id);
        const invoice = invoices.find(i => i.id === id);
        if (invoice) {
            const newTitle = prompt("Edit Service Title:", invoice.title);
            const newAmount = parseFloat(prompt("Edit Amount:", invoice.amount));
            
            if (newTitle && !isNaN(newAmount) && newAmount > 0) {
                invoice.title = newTitle;
                invoice.amount = newAmount;
                localStorage.setItem('invoices', JSON.stringify(invoices));
                renderInvoices();
            } else {
                alert("Invalid inputs.");
            }
        }
    }
});

populateClientDropdown();
renderInvoices();