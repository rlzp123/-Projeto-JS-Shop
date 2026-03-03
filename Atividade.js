function checkoutInteligente(inputPreco, inputQtd, inputCupom) {
    
    const preco = parseFloat(inputPreco);
    const quantidade = parseInt(inputQtd);
    const cupom = (inputCupom === "true");

    // Aqui podemos ver que todos os valores chegam como string.


    if (isNaN(preco) || isNaN(quantidade)) {
        console.log("❌ Erro: Preço ou quantidade inválidos.");
        return;
    }

    let subtotal = preco * quantidade;

    if (cupom) {
        subtotal *= 0.9;
        console.log("🎟 Cupom aplicado! 10% de desconto.");
    }

    const totalFormatado = subtotal.toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL"
    });

    console.log("💰 Total da compra:", totalFormatado);
}

// O código valida se preço e quantidade são números; se não forem, exibe erro e encerra. 
// Depois calcula o subtotal (preço × quantidade), aplica 10% de desconto se houver cupom, 
// formata o valor para Real (R$) e mostra o total no console.



// CHAMANDO A FUNÇÃO
checkoutInteligente("125.50", "3", "true");




// checkoutInteligente("50.00", "2", "false");


// checkoutInteligente("50.00", "2", "true");


// checkoutInteligente("abc", "2", "true");



// Explicação: 

//Quando usamos parseFloat em uma letra, 
// o resultado é NaN. Por isso usei isNaN() para validar.