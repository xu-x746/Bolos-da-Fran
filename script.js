function irPara(pagina){
    window.location.href = pagina;
}

function irWhatsapp(){
    const mensagem="Olá, tudo bem? Vim pelo o seu site e gostaria de entrar em contato com você";
    const link="https://wa.me/5511959703908?text=" + encodeURIComponent(mensagem);
    irPara(link)
}

const pedidos = {
    1: { nome: "Ninho", quantidade: 0, preco: 13 },
    2: { nome: "Brigadeiro Branco", quantidade: 0, preco: 13 },
    3: { nome: "Ninho com geleia de morango", quantidade: 0, preco: 13 },
    4: { nome: "Brigadeiro", quantidade: 0, preco: 13 },
    5: { nome: "Dois Amores", quantidade: 0, preco: 13 },
    6: {
        nome: "Oreo",
        preco: 13,
        massas: {
            Chocolate: 0,
            Baunilha: 0
        }
    },

    7: {
        nome: "Maracujá",
        preco: 13,
        massas: {
            Chocolate: 0,
            Baunilha: 0
        }
    },

    8: { nome: "Prestigio", quantidade: 0, preco: 13}
};


function alterarQuantidade(id, valor) {

    pedidos[id].quantidade += valor;

    if (pedidos[id].quantidade < 0) {
        pedidos[id].quantidade = 0;
    }

    document.getElementById(`qtd-${id}`).textContent =
        pedidos[id].quantidade;
}

function alterarMassa(id, massa, valor) {

    pedidos[id].massas[massa] += valor;

    if (pedidos[id].massas[massa] < 0) {
        pedidos[id].massas[massa] = 0;
    }

    let nome = pedidos[id].nome.toLowerCase();

    if (nome === "maracujá") {
        nome = "maracuja";
    }

    document.getElementById(
        `${nome}-${massa.toLowerCase()}`
    ).textContent = pedidos[id].massas[massa];
}

function cadastrarCliente() {

    const nome = document.getElementById("nomeCliente").value.trim();
    const indicou = document.getElementById("indicouCliente").value.trim();

    if (nome === "" || indicou === "") {
        alert("Preencha seu nome e quem indicou");
        return;
    }

    const cliente = {
        nome: nome,
        indicou: indicou
    };

    localStorage.setItem("cliente", JSON.stringify(cliente));

    alert("Obrigadaaa! 💕");

    irPara("home.html");
}


function enviarPedido() {

    const cliente = JSON.parse(localStorage.getItem("cliente"));

    if (!cliente) {
        alert("Você precisa se cadastrar antes de fazer o pedido!");
        irPara("index.html");
        return;
    }

    let mensagem = "🍰 *NOVO PEDIDO - BOLOS DA FRAN*%0A%0A";

    mensagem += `👤 Cliente: ${cliente.nome}%0A`;
    mensagem += `📱 Indicação de: ${cliente.indicou}%0A%0A`;

    let total = 0;
    let temPedido = false;

    for (const id in pedidos) {

        const bolo = pedidos[id];

        // =========================
        // BOLOS NORMAIS
        // =========================

        if (bolo.quantidade !== undefined) {

            if (bolo.quantidade > 0) {

                temPedido = true;

                const subtotal =
                    bolo.quantidade * bolo.preco;

                total += subtotal;

                mensagem += `🍰 ${bolo.nome}%0A`;
                mensagem += `   Quantidade: ${bolo.quantidade}%0A`;
                mensagem += `   Valor unitário: R$ ${bolo.preco.toFixed(2).replace(".", ",")}%0A`;
                mensagem += `   Subtotal: R$ ${subtotal.toFixed(2).replace(".", ",")}%0A%0A`;
            }
        }

        // =========================
        // OREO / MARACUJÁ
        // =========================

        else {

            const chocolate = bolo.massas.Chocolate;
            const baunilha = bolo.massas.Baunilha;

            const quantidadeTotal =
                chocolate + baunilha;

            if (quantidadeTotal > 0) {

                temPedido = true;

                const subtotal =
                    quantidadeTotal * bolo.preco;

                total += subtotal;

                mensagem += `🍰 ${bolo.nome}%0A`;
                mensagem += `   Quantidade total: ${quantidadeTotal}%0A`;

                if (chocolate > 0) {
                    mensagem += `   🍫 Massa de chocolate: ${chocolate}%0A`;
                }

                if (baunilha > 0) {
                    mensagem += `   🍦 Massa de baunilha: ${baunilha}%0A`;
                }

                mensagem += `   Valor unitário: R$ ${bolo.preco.toFixed(2).replace(".", ",")}%0A`;
                mensagem += `   Subtotal: R$ ${subtotal.toFixed(2).replace(".", ",")}%0A%0A`;
            }
        }
    }

    // =========================
    // VERIFICAÇÃO
    // =========================

    if (!temPedido) {
        alert("Escolha pelo menos um bolo antes de fazer o pedido!");
        return;
    }

    // =========================
    // OBSERVAÇÃO
    // =========================

    const observacao =
        document.getElementById("observacaoPedido").value.trim();

    if (observacao !== "") {

        mensagem += "📝 *Observação:*%0A";
        mensagem += `${observacao}%0A%0A`;
    }

    // =========================
    // TOTAL
    // =========================

    mensagem += `💰 *TOTAL: R$ ${total.toFixed(2).replace(".", ",")}*%0A%0A`;

    mensagem += "📱 Pedido realizado pelo site.";

    const numero = "5511959703908";

    window.open(
        `https://wa.me/${numero}?text=${mensagem}`,
        "_blank"
    );
}