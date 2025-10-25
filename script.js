// Elements
const nameInput = document.getElementById('name');
const phoneInput = document.getElementById('phone');
const emailInput = document.getElementById('email');
const addBtn = document.getElementById('addBtn');
const searchInput = document.getElementById('search');
const contactList = document.getElementById('contactList');

let contacts = JSON.parse(localStorage.getItem('contacts')) || [];

// Add or update contact
addBtn.addEventListener('click', () => {
    const name = nameInput.value.trim();
    const phone = phoneInput.value.trim();
    const email = emailInput.value.trim();

    if (!name || !phone || !email) {
        alert("Please fill all fields!");
        return;
    }

    const existingIndex = contacts.findIndex(c => c.phone === phone);
    if (existingIndex >= 0) {
        contacts[existingIndex] = { name, phone, email };
    } else {
        contacts.push({ name, phone, email });
    }

    localStorage.setItem('contacts', JSON.stringify(contacts));
    displayContacts();
    clearForm();
});

// Display contacts
function displayContacts(filtered = null) {
    const list = filtered || contacts;
    contactList.innerHTML = '';

    list.forEach(contact => {
        const li = document.createElement('li');
        li.innerHTML = `
            <div class="contact-info">
                <span>${contact.name}</span>
                <span>${contact.phone}</span>
                <span>${contact.email}</span>
            </div>
            <div class="contact-actions">
                <button class="edit" onclick="editContact('${contact.phone}')">
                  <i class="bi bi-pencil"></i>
                </button>
                <button class="delete" onclick="deleteContact('${contact.phone}')">
                  <i class="bi bi-trash"></i>
                </button>
            </div>
        `;
        contactList.appendChild(li);
    });
}

// Clear input fields
function clearForm() {
    nameInput.value = '';
    phoneInput.value = '';
    emailInput.value = '';
}

// Edit contact
function editContact(phone) {
    const contact = contacts.find(c => c.phone === phone);
    if (!contact) return;
    nameInput.value = contact.name;
    phoneInput.value = contact.phone;
    emailInput.value = contact.email;
}

// Delete contact
function deleteContact(phone) {
    contacts = contacts.filter(c => c.phone !== phone);
    localStorage.setItem('contacts', JSON.stringify(contacts));
    displayContacts();
}

// Search contacts
searchInput.addEventListener('input', () => {
    const query = searchInput.value.toLowerCase();
    const filtered = contacts.filter(c => 
        c.name.toLowerCase().includes(query) || 
        c.phone.includes(query) ||
        c.email.toLowerCase().includes(query)
    );
    displayContacts(filtered);
});

// Initial display
displayContacts();

// Register Service Worker
if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("sw.js")
      .then(() => console.log("Service Worker registered!"))
      .catch(err => console.log("Service Worker registration failed:", err));
  });
}

