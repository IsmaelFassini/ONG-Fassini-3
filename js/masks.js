// Aguarda o DOM carregar para anexar os eventos
document.addEventListener('DOMContentLoaded', function() {
    
    const inputCPF = document.getElementById('cpf');
    const inputTelefone = document.getElementById('telefone');
    const inputCEP = document.getElementById('cep');

    if (inputCPF) {
        inputCPF.addEventListener('input', formatCPF);
    }
    if (inputTelefone) {
        inputTelefone.addEventListener('input', formatTelefone);
    }
    if (inputCEP) {
        inputCEP.addEventListener('input', formatCEP);
    }

});

/**
 * Formata o valor do input para CPF (000.000.000-00)
 */
function formatCPF(e) {
    let value = e.target.value.replace(/\D/g, ''); // Remove tudo que não é dígito
    
    if (value.length > 11) {
        value = value.substring(0, 11);
    }

    value = value.replace(/(\d{3})(\d)/, '$1.$2'); // Coloca ponto após o 3º dígito
    value = value.replace(/(\d{3})(\d)/, '$1.$2'); // Coloca ponto após o 6º dígito
    value = value.replace(/(\d{3})(\d{1,2})$/, '$1-$2'); // Coloca hífen antes dos 2 últimos dígitos
    
    e.target.value = value;
}

/**
 * Formata o valor do input para Telefone (00) 00000-0000
 */
function formatTelefone(e) {
    let value = e.target.value.replace(/\D/g, '');

    if (value.length > 11) {
        value = value.substring(0, 11);
    }

    if (value.length > 10) {
        // Formato (00) 00000-0000 (celular)
        value = value.replace(/^(\d{2})(\d{5})(\d{4})$/, '($1) $2-$3');
    } else if (value.length > 6) {
        // Formato (00) 0000-0000 (fixo) - adaptando máscara
        value = value.replace(/^(\d{2})(\d{4})(\d{0,4})$/, '($1) $2-$3');
    } else if (value.length > 2) {
        value = value.replace(/^(\d{2})(\d{0,5})$/, '($1) $2');
    } else if (value.length > 0) {
        value = value.replace(/^(\d*)$/, '($1');
    }
    
    e.target.value = value;
}

/**
 * Formata o valor do input para CEP (00000-000)
 */
function formatCEP(e) {
    let value = e.target.value.replace(/\D/g, '');
    
    if (value.length > 8) {
        value = value.substring(0, 8);
    }

    value = value.replace(/(\d{5})(\d{1,3})$/, '$1-$2');
    
    e.target.value = value;
}