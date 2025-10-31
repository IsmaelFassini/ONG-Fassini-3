/* ==========================================================================
   Lógica de Formulário: Validação JS e Local Storage
   ========================================================================== */

// Esta função é CHAMADA PELO ROTEADOR sempre que a página de cadastro é renderizada
function initializeFormLogic() {
    const form = document.getElementById('cadastroForm');
    if (!form) return; // Sai se o formulário não existir na página atual

    // 1. Aplicar máscaras (o script 'masks.js' já deve estar carregado)
    // Precisamos re-anexar os listeners toda vez que o form é renderizado
    form.querySelector('#cpf')?.addEventListener('input', formatCPF);
    form.querySelector('#telefone')?.addEventListener('input', formatTelefone);
    form.querySelector('#cep')?.addEventListener('input', formatCEP);

    // 2. Anexar o listener de submit para validação
    form.addEventListener('submit', handleFormSubmit);

    // 3. Carregar dados do Local Storage ao renderizar o form
    loadDataFromLocalStorage(form);
}

/**
 * Lida com o evento de submit do formulário
 */
function handleFormSubmit(event) {
    event.preventDefault(); // Impede o envio real
    const form = event.target;
    
    if (validateForm(form)) {
        // Se for válido, salva no localStorage
        saveDataToLocalStorage(form);
        
        // Mostra mensagem de sucesso
        showAlert(
            'form-alert-container',
            'success',
            '<strong>Sucesso!</strong> Seus dados foram salvos no navegador.'
        );
        form.reset();
        
    } else {
        // Mostra mensagem de erro
        showAlert(
            'form-alert-container',
            'danger',
            '<strong>Erro:</strong> Por favor, corrija os campos inválidos.'
        );
    }
}

/**
 * Valida todos os campos do formulário
 * @returns {boolean} - true se o formulário for válido, false caso contrário
 */
function validateForm(form) {
    let isValid = true;
    const inputs = form.querySelectorAll('input[required]');

    inputs.forEach(input => {
        const errorElement = document.getElementById(`error-${input.id}`);
        
        if (!input.checkValidity()) {
            isValid = false;
            input.classList.add('is-invalid');
            
            // Mensagens de erro customizadas
            if (input.validity.valueMissing) {
                showError(errorElement, `O campo ${input.labels[0].textContent.replace(':', '')} é obrigatório.`);
            } else if (input.validity.patternMismatch) {
                showError(errorElement, `Formato inválido. Ex: ${input.placeholder}`);
            } else if (input.validity.tooShort) {
                showError(errorElement, `Deve ter no mínimo ${input.minLength} caracteres.`);
            } else if (input.validity.typeMismatch) {
                showError(errorElement, 'Por favor, insira um e-mail válido.');
            }
            
        } else {
            // Limpa o erro se for válido
            input.classList.remove('is-invalid');
            clearError(errorElement);
        }
    });
    
    return isValid;
}

function showError(element, message) {
    element.textContent = message;
    element.classList.add('is-visible');
}

function clearError(element) {
    element.textContent = '';
    element.classList.remove('is-visible');
}

/**
 * Salva os dados do formulário no Local Storage
 */
function saveDataToLocalStorage(form) {
    const formData = new FormData(form);
    const data = Object.fromEntries(formData.entries());
    localStorage.setItem('cadastroVoluntario', JSON.stringify(data));
}

/**
 * Carrega os dados do Local Storage e preenche o formulário
 */
function loadDataFromLocalStorage(form) {
    const dataString = localStorage.getItem('cadastroVoluntario');
    if (dataString) {
        const data = JSON.parse(dataString);
        
        // Preenche cada campo do formulário com os dados salvos
        for (const key in data) {
            if (form.elements[key]) {
                form.elements[key].value = data[key];
            }
        }
    }
}

/**
 * Função auxiliar para mostrar alertas (reutiliza o componente de alerta)
 */
function showAlert(containerId, type, message) {
    const container = document.getElementById(containerId);
    if (!container) return;

    const alertHtml = `
        <div class="alert alert-${type}" role="alert">
          <span class="alert-text">${message}</span>
          <button class="alert-close" aria-label="Fechar" onclick="this.parentElement.remove()">&times;</button>
        </div>
    `;
    container.innerHTML = alertHtml;
}