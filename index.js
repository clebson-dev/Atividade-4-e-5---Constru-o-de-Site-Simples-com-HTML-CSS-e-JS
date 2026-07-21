const ctaButton = document.getElementById('ctaButton');
const secaoInscricao = document.getElementById('inscricao');

ctaButton.addEventListener('click', () => {
    secaoInscricao.scrollIntoView({ behavior: 'smooth' });
    
    setTimeout(() => {
        alert('Ótima escolha! Preencha seus dados abaixo para garantir sua vaga no webinar.');
    }, 500);
});

const cepInput = document.getElementById('cep');
const ruaInput = document.getElementById('rua');
const bairroInput = document.getElementById('bairro');
const cidadeInput = document.getElementById('cidade');
const estadoInput = document.getElementById('estado');
const cepStatus = document.getElementById('cep-status');

cepInput.addEventListener('blur', async () => {
    let cep = cepInput.value.replace(/\D/g, '');

    if (cep.length === 8) {
        cepStatus.textContent = "Buscando endereço...";
        
        try {
            const resposta = await fetch(`https://viacep.com.br/ws/${cep}/json/`);
            const dados = await resposta.json();

            if (dados.erro) {
                cepStatus.textContent = "CEP não encontrado.";
                limparCamposEndereco();
            } else {
                ruaInput.value = dados.logradouro;
                bairroInput.value = dados.bairro;
                cidadeInput.value = dados.localidade;
                estadoInput.value = dados.uf;
                cepStatus.textContent = "";
            }
        } catch (erro) {
            cepStatus.textContent = "Erro ao buscar o CEP.";
            console.error("Erro na API ViaCEP:", erro);
        }
    } else if (cep.length > 0) {
        cepStatus.textContent = "CEP inválido. Digite 8 números.";
        limparCamposEndereco();
    }
});

function limparCamposEndereco() {
    ruaInput.value = '';
    bairroInput.value = '';
    cidadeInput.value = '';
    estadoInput.value = '';
}

const form = document.getElementById('contactForm');

form.addEventListener('submit', (evento) => {
    evento.preventDefault();
    
    const nome = document.getElementById('nome').value;
    
    alert(`Obrigado, ${nome}! Sua inscrição foi recebida com sucesso.`);
    form.reset();
    limparCamposEndereco();
});