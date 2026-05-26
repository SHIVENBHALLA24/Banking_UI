let appData = {
    user: {
        name: "John Doe",
        email: "john.doe@email.com",
        phone: "+1 234 567 8900",
        password: "password123"
    },
    accounts: [
        {
            id: "ACC001",
            type: "Checking Account",
            class: "checking",
            number: "**** 1234",
            balance: 15420.75
        },
        {
            id: "ACC002",
            type: "Savings Account",
            class: "savings",
            number: "**** 5678",
            balance: 45000.00
        },
        {
            id: "ACC003",
            type: "Credit Card",
            class: "credit",
            number: "**** 9012",
            balance: 2340.50
        }
    ],
    transactions: [
        {
            id: "TXN001",
            date: "2026-05-25",
            description: "Grocery Store - SuperMart",
            category: "Food & Dining",
            icon: "🛒",
            iconBg: "#fef3c7",
            type: "debit",
            amount: 125.50
        },
        {
            id: "TXN002",
            date: "2026-05-24",
            description: "Salary Deposit",
            category: "Income",
            icon: "💼",
            iconBg: "#dcfce7",
            type: "credit",
            amount: 5000.00
        },
        {
            id: "TXN003",
            date: "2026-05-23",
            description: "Netflix Subscription",
            category: "Entertainment",
            icon: "🎬",
            iconBg: "#e0e7ff",
            type: "debit",
            amount: 15.99
        },
        {
            id: "TXN004",
            date: "2026-05-22",
            description: "Gas Station - QuickFuel",
            category: "Transportation",
            icon: "⛽",
            iconBg: "#fee2e2",
            type: "debit",
            amount: 45.00
        },
        {
            id: "TXN005",
            date: "2026-05-21",
            description: "Amazon Purchase",
            category: "Shopping",
            icon: "📦",
            iconBg: "#fce7f3",
            type: "debit",
            amount: 89.99
        }
    ]
};

document.addEventListener('DOMContentLoaded', function() {
    initApp();
});

function initApp() {
    const savedData = localStorage.getItem('bankUIAppData');
    if (savedData) {
        appData = JSON.parse(savedData);
    }

    setupEventListeners();
    checkLoginStatus();
}

function saveData() {
    localStorage.setItem('bankUIAppData', JSON.stringify(appData));
}

function setupEventListeners() {
    document.getElementById('login-form').addEventListener('submit', handleLogin);
    document.getElementById('logout-btn').addEventListener('click', handleLogout);
    document.getElementById('transfer-form').addEventListener('submit', handleTransfer);
    document.getElementById('payment-form').addEventListener('submit', handlePayment);
    document.getElementById('settings-form').addEventListener('submit', handleSettings);
    document.getElementById('close-modal-btn').addEventListener('click', closeModal);

    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const page = this.getAttribute('data-page');
            navigateTo(page);
        });
    });

    document.getElementById('search-transactions').addEventListener('input', filterTransactions);
    document.getElementById('filter-type').addEventListener('change', filterTransactions);
}

function checkLoginStatus() {
    const isLoggedIn = localStorage.getItem('bankUILoggedIn');
    if (isLoggedIn === 'true') {
        showMainApp();
    }
}

function handleLogin(e) {
    e.preventDefault();
    const email = document.getElementById('login-email').value;
    const password = document.getElementById('login-password').value;

    if (email === appData.user.email && password === appData.user.password) {
        localStorage.setItem('bankUILoggedIn', 'true');
        showMainApp();
    } else {
        alert('Invalid email or password. Please try again.');
    }
}

function handleLogout() {
    localStorage.setItem('bankUILoggedIn', 'false');
    document.getElementById('login-page').style.display = 'flex';
    document.getElementById('main-app').style.display = 'none';
}

function showMainApp() {
    document.getElementById('login-page').style.display = 'none';
    document.getElementById('main-app').style.display = 'flex';
    renderAll();
}

function navigateTo(page) {
    document.querySelectorAll('.nav-link').forEach(link => {
        link.classList.remove('active');
    });
    document.querySelector(`[data-page="${page}"]`).classList.add('active');

    document.querySelectorAll('.page').forEach(p => {
        p.style.display = 'none';
    });
    document.getElementById(`${page}-page`).style.display = 'block';

    const pageTitles = {
        dashboard: 'Dashboard',
        accounts: 'Accounts',
        transfer: 'Transfer Money',
        payments: 'Payments',
        transactions: 'Transactions',
        settings: 'Settings'
    };
    document.getElementById('page-title').textContent = pageTitles[page];

    if (page === 'accounts') {
        renderAccounts('all-accounts-grid');
    } else if (page === 'transfer') {
        populateAccountSelects();
    } else if (page === 'payments') {
        populateAccountSelect('payment-from');
    } else if (page === 'transactions') {
        renderAllTransactions();
    } else if (page === 'settings') {
        populateSettingsForm();
    }
}

function renderAll() {
    renderUserData();
    renderAccounts('accounts-grid');
    renderTransactions('transactions-list', appData.transactions.slice(0, 5));
}

function renderUserData() {
    const userNameEls = document.querySelectorAll('#user-name, #header-user-name');
    userNameEls.forEach(el => {
        el.textContent = appData.user.name;
    });
}

function renderAccounts(elementId) {
    const accountsGrid = document.getElementById(elementId);
    if (!accountsGrid) return;

    accountsGrid.innerHTML = appData.accounts.map(account => `
        <div class="account-card ${account.class}">
            <div class="account-type">${account.type}</div>
            <div class="account-number">${account.number}</div>
            <div class="balance">$${account.balance.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</div>
        </div>
    `).join('');
}

function renderTransactions(elementId, transactions) {
    const transactionsList = document.getElementById(elementId);
    if (!transactionsList) return;

    transactionsList.innerHTML = transactions.map(transaction => `
        <div class="transaction-item">
            <div class="transaction-info">
                <div class="transaction-icon" style="background-color: ${transaction.iconBg}">
                    ${transaction.icon}
                </div>
                <div class="transaction-details">
                    <h4>${transaction.description}</h4>
                    <p>${transaction.category} • ${transaction.date}</p>
                </div>
            </div>
            <div class="transaction-amount ${transaction.type}">
                ${transaction.type === 'credit' ? '+' : '-'}$${transaction.amount.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
            </div>
        </div>
    `).join('');
}

function renderAllTransactions() {
    renderTransactions('all-transactions-list', appData.transactions);
}

function filterTransactions() {
    const searchTerm = document.getElementById('search-transactions').value.toLowerCase();
    const filterType = document.getElementById('filter-type').value;

    let filtered = appData.transactions.filter(tx => {
        const matchesSearch = tx.description.toLowerCase().includes(searchTerm) ||
                            tx.category.toLowerCase().includes(searchTerm);
        const matchesType = filterType === 'all' || tx.type === filterType;
        return matchesSearch && matchesType;
    });

    renderTransactions('all-transactions-list', filtered);
}

function populateAccountSelects() {
    populateAccountSelect('transfer-from');
    populateAccountSelect('transfer-to');
}

function populateAccountSelect(selectId) {
    const select = document.getElementById(selectId);
    if (!select) return;

    select.innerHTML = appData.accounts.map(account => 
        `<option value="${account.id}">${account.type} ($${account.balance.toLocaleString('en-US', { minimumFractionDigits: 2 })})</option>`
    ).join('');
}

function handleTransfer(e) {
    e.preventDefault();
    const fromId = document.getElementById('transfer-from').value;
    const toId = document.getElementById('transfer-to').value;
    const amount = parseFloat(document.getElementById('transfer-amount').value);
    const note = document.getElementById('transfer-note').value;

    if (fromId === toId) {
        alert('Please select different accounts for transfer.');
        return;
    }

    const fromAccount = appData.accounts.find(a => a.id === fromId);
    const toAccount = appData.accounts.find(a => a.id === toId);

    if (fromAccount.balance < amount) {
        alert('Insufficient funds in the source account.');
        return;
    }

    fromAccount.balance -= amount;
    toAccount.balance += amount;

    const today = new Date().toISOString().split('T')[0];
    appData.transactions.unshift({
        id: 'TXN' + Date.now(),
        date: today,
        description: `Transfer to ${toAccount.type}${note ? ' - ' + note : ''}`,
        category: 'Transfer',
        icon: '💸',
        iconBg: '#dbeafe',
        type: 'debit',
        amount: amount
    });
    appData.transactions.unshift({
        id: 'TXN' + (Date.now() + 1),
        date: today,
        description: `Transfer from ${fromAccount.type}${note ? ' - ' + note : ''}`,
        category: 'Transfer',
        icon: '💸',
        iconBg: '#dbeafe',
        type: 'credit',
        amount: amount
    });

    saveData();
    renderAll();
    populateAccountSelects();
    document.getElementById('transfer-form').reset();
    showModal('Transfer Successful!', `$${amount.toLocaleString('en-US', { minimumFractionDigits: 2 })} has been transferred successfully.`);
}

function handlePayment(e) {
    e.preventDefault();
    const fromId = document.getElementById('payment-from').value;
    const recipient = document.getElementById('payment-recipient').value;
    const amount = parseFloat(document.getElementById('payment-amount').value);
    const note = document.getElementById('payment-note').value;

    const fromAccount = appData.accounts.find(a => a.id === fromId);

    if (fromAccount.balance < amount) {
        alert('Insufficient funds.');
        return;
    }

    fromAccount.balance -= amount;

    const today = new Date().toISOString().split('T')[0];
    appData.transactions.unshift({
        id: 'TXN' + Date.now(),
        date: today,
        description: `Payment to ${recipient}${note ? ' - ' + note : ''}`,
        category: 'Payment',
        icon: '💵',
        iconBg: '#fef3c7',
        type: 'debit',
        amount: amount
    });

    saveData();
    renderAll();
    populateAccountSelect('payment-from');
    document.getElementById('payment-form').reset();
    showModal('Payment Successful!', `$${amount.toLocaleString('en-US', { minimumFractionDigits: 2 })} has been paid to ${recipient}.`);
}

function populateSettingsForm() {
    document.getElementById('settings-name').value = appData.user.name;
    document.getElementById('settings-email').value = appData.user.email;
    document.getElementById('settings-phone').value = appData.user.phone;
}

function handleSettings(e) {
    e.preventDefault();
    appData.user.name = document.getElementById('settings-name').value;
    appData.user.email = document.getElementById('settings-email').value;
    appData.user.phone = document.getElementById('settings-phone').value;

    saveData();
    renderUserData();
    showModal('Settings Saved!', 'Your account settings have been updated successfully.');
}

function showModal(title, message) {
    document.getElementById('modal-title').textContent = title;
    document.getElementById('modal-message').textContent = message;
    document.getElementById('success-modal').classList.add('show');
}

function closeModal() {
    document.getElementById('success-modal').classList.remove('show');
}
