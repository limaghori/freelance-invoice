
let clients = JSON.parse(localStorage.getItem('clients')) || [];
let invoices = JSON.parse(localStorage.getItem('invoices')) || [];

const statClients = document.getElementById('stat-clients');
const statRevenue = document.getElementById('stat-revenue');
const statUnpaid = document.getElementById('stat-unpaid');

function renderDashboard() {
    
    if (statClients) {
        statClients.innerText = clients.length;
    }

    if (statRevenue) {
        const totalRevenue = invoices
            .filter(invoice => invoice.paid === true)
            .reduce((sum, invoice) => sum + parseFloat(invoice.amount), 0);
        
        statRevenue.innerText =` $${totalRevenue.toFixed(2)}`;
    }


    if (statUnpaid) {
        const pendingCount = invoices.filter(invoice => invoice.paid === false).length;
        statUnpaid.innerText = pendingCount;
    }
}

renderDashboard();
const quoteBox = document.getElementById('quote-box');
if (quoteBox) {
    const quotes = [
        "Focus on being productive instead of busy.",
        "Your caliber is precisely determined by your dedication.",
        "Good design is through business made visible.",
        "The best way to predict the future is to create it."
    ];
    
    const randomQuote = quotes[Math.floor(Math.random() * quotes.length)];
    quoteBox.innerText = `"${randomQuote}"`;
}