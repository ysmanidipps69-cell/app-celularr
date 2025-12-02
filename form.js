// form.js - selecione pelo ID que usamos no HTML (#form-contato)
const form = document.querySelector('#form-contato');

form.addEventListener('submit', async function (e) {
    e.preventDefault();

    const nome = form.nome.value.trim();
    const email = form.email.value.trim();
    const mensagem = form.mensagem.value.trim();

    if (!nome || !email || !mensagem) {
        alert('Por favor, preencha todos os campos.');
        return;
    }

    try {
        // se seu server Node estiver em http://localhost:3000 (padrão)
        const res = await fetch('/contato', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ nome, email, mensagem })
        });

        const data = await res.json();

        if (res.ok && data.success) {
            alert(data.message || 'Mensagem enviada com sucesso!');
            form.reset();
        } else {
            // mostra a mensagem de erro vinda do servidor se existir
            alert('Erro: ' + (data.message || 'Erro ao enviar a mensagem.'));
            console.error('Resposta do servidor:', data);
        }
    } catch (err) {
        console.error('Fetch error:', err);
        alert('Ocorreu um erro ao enviar a mensagem. Veja console para detalhes.');
    }

});
