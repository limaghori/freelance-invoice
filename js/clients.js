
let clients = JSON.parse(localStorage.getItem('clients')) || [];

const clientForm = document.getElementById('client-form');
const clientTable = document.getElementById('client-list');

function renderClients() {
    if (!clientTable) return;
    
    if (clients.length === 0) {
        clientTable.innerHTML = '<tr><td colspan="4" style="text-align:center; padding:1rem;">No clients found.</td></tr>';
        return;
    }

    clientTable.innerHTML = clients.map(client => `
        <tr>
            <td style="padding: 0.75rem; border-bottom: 1px solid #e2e8f0;">${client.name}</td>
            <td style="padding: 0.75rem; border-bottom: 1px solid #e2e8f0;">${client.email}</td>
            <td style="padding: 0.75rem; border-bottom: 1px solid #e2e8f0;">${client.company || '-'}</td>
            <td style="padding: 0.75rem; border-bottom: 1px solid #e2e8f0;">
                <button class="delete-btn" data-id="${client.id}" style="background:#dc2626; color:white; border:none; padding:4px 8px; border-radius:4px; cursor:pointer;">Delete</button>
            </td>
        </tr>
    `).join('');
}

if (clientForm) {
    clientForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const name = document.getElementById('name').value.trim();
        const email = document.getElementById('email').value.trim();
        const company = document.getElementById('company') ? document.getElementById('company').value.trim() : '';

        if (!name || !email) {
            alert('Please fill in Name and Email.');
            return;
        }

        const newClient = {
            id: Date.now(), 
            name: name,
            email: email,
            company: company
        };

        clients.push(newClient);
        localStorage.setItem('clients', JSON.stringify(clients)); // ذخیره دقیق در حافظه
        
        renderClients();
        clientForm.reset();
    });
}

document.addEventListener('click', (e) => {
    if (e.target.classList.contains('delete-btn')) {
        const id = parseFloat(e.target.dataset.id);
        if (confirm('Are you sure you want to delete this client?')) {
            clients = clients.filter(c => c.id !== id);
            localStorage.setItem('clients', JSON.stringify(clients));
            renderClients();
        }
    }
});

renderClients();