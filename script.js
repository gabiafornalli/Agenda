// Vetor principal para armazenar os contatos
let contacts = [];
let nextId = 1; // Gerador de IDs únicos

// Selecionando elementos do DOM
const form = document.getElementById('contact-form');
const idInput = document.getElementById('contact-id');
const nameInput = document.getElementById('name');
const emailInput = document.getElementById('email');
const phoneInput = document.getElementById('phone');
const submitBtn = document.getElementById('submit-btn');
const filterInput = document.getElementById('filter');
const totalContactsSpan = document.getElementById('total-contacts');
const tableBody = document.querySelector('#contacts-table tbody');

// Evento de envio do formulário (Cadastro ou Alteração)
form.addEventListener('submit', function(e) {
    e.preventDefault(); // Evita o recarregamento da página
    
    const id = idInput.value;
    const name = nameInput.value;
    const email = emailInput.value;
    const phone = phoneInput.value;

    if (id) {
        // Modo Alteração
        const index = contacts.findIndex(c => c.id == id);
        if (index !== -1) {
            contacts[index] = { id: Number(id), name, email, phone };
        }
        // Reseta o botão para modo de cadastro
        submitBtn.textContent = 'Cadastrar';
        submitBtn.style.backgroundColor = '#27ae60';
    } else {
        // Modo Cadastro
        contacts.push({ id: nextId++, name, email, phone });
    }

    // Limpa o formulário e atualiza a tela
    form.reset();
    idInput.value = '';
    renderTable();
});

// Evento de digitação no campo de filtro
filterInput.addEventListener('input', function() {
    renderTable(this.value);
});

// Função para desenhar a tabela na tela
function renderTable(filterText = '') {
    // Limpa a tabela atual
    tableBody.innerHTML = '';
    
    // Filtra os contatos (ignorando maiúsculas e minúsculas)
    const filteredContacts = contacts.filter(contact => 
        contact.name.toLowerCase().includes(filterText.toLowerCase())
    );

    // Cria as linhas da tabela para os contatos filtrados
    filteredContacts.forEach(contact => {
        const tr = document.createElement('tr');
        
        tr.innerHTML = `
            <td>${contact.name}</td>
            <td>${contact.email}</td>
            <td>${contact.phone}</td>
            <td>
                <button class="btn-edit" onclick="editContact(${contact.id})">Alterar</button>
                <button class="btn-delete" onclick="deleteContact(${contact.id})">Excluir</button>
            </td>
        `;
        tableBody.appendChild(tr);
    });

    // O total mostra a quantidade absoluta de cadastros (independente do filtro)
    totalContactsSpan.textContent = contacts.length;
}

// Função para preparar a edição de um contato
function editContact(id) {
    const contact = contacts.find(c => c.id === id);
    if (contact) {
        idInput.value = contact.id;
        nameInput.value = contact.name;
        emailInput.value = contact.email;
        phoneInput.value = contact.phone;
        
        // Muda o visual do botão para indicar que é uma edição
        submitBtn.textContent = 'Salvar Alteração';
        submitBtn.style.backgroundColor = '#f39c12';
    }
}

// Função para excluir um contato
function deleteContact(id) {
    if (confirm('Tem certeza que deseja excluir este contato?')) {
        // Filtra o array removendo o contato com o ID escolhido
        contacts = contacts.filter(c => c.id !== id);
        renderTable(filterInput.value); // Re-renderiza mantendo o filtro ativo
    }
}