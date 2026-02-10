function comparar() {

            const n1 = document.getElementById('nome1').value || "Cerveja A";
            const n2 = document.getElementById('nome2').value || "Cerveja B";

            const ml1 = parseFloat(document.getElementById('ml1').value);
            const p1 = parseFloat(document.getElementById('price1').value);
            const ml2 = parseFloat(document.getElementById('ml2').value);
            const p2 = parseFloat(document.getElementById('price2').value);

            if (!ml1 || !p1 || !ml2 || !p2) {
                alert("Preecha todos os campos!")
                return;
            }

            const custoLitre1 = (p1 / ml1) * 1000;
            const custoLitre2 = (p2 / ml2) * 1000;
            
            let mensagem = `Opção A: R$ ${custoLitre1.toFixed(2)}/litro<br>`;
            mensagem += `Opção B: R$ ${custoLitre2.toFixed(2)}/litro<br><br>`;

            if (custoLitre1 < custoLitre2) {
                mensagem += `${n1} é mais barata`;
            } else if (custoLitre2 < custoLitre1) {
                mensagem += `${n2} é mais barata`;
            } else {
                mensagem += "Os preços são iguais!";
            }
            document.getElementById('resultado').innerHTML = mensagem;

            const novoResultado = `
            <div class="item-historico" style="border-bottom: 1px solid #eee; padding: 10px 0;">
                <strong>${mensagem}</strong><br>
                <small>${n1}: R$ ${custoLitre1.toFixed(2)}/L | 
                    ${n2}: R$ ${custoLitre2.toFixed(2)}/L</small>
            </div> <hr>`;
            document.getElementById('historico').insertAdjacentHTML('afterbegin', novoResultado);
            
        }

        function limparCampos() {
            document.getElementById('nome1').value = "";
            document.getElementById('nome2').value = "";
            document.getElementById('ml1').value = "";
            document.getElementById('price1').value = "";
            document.getElementById('ml2').value = "";
            document.getElementById('price2').value = "";
        }
        