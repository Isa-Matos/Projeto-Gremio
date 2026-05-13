document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('scheduleForm');
    const imgResultado = document.getElementById('resultado');
    const mensagemErro = document.getElementById('mensagem-erro');
    
    if (!form) {
        console.error('Formulário não encontrado!');
        return;
    }
    
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Esconder resultados anteriores
        imgResultado.style.display = 'none';
        mensagemErro.style.display = 'none';
        
        // Obter valores dos selects
        const turma = document.getElementById('turma').value;
        const periodo = document.getElementById('periodo').value;
        const dia = document.getElementById('dia').value;
        
        console.log('Valores selecionados:', { turma, periodo, dia });
        
        // Verificar se todos os campos foram preenchidos
        if (!turma || !periodo || !dia) {
            mostrarErro('Por favor, selecione todas as opções.');
            return;
        }
        
        // Mapeamento das imagens
        const imagens = {
            "1A": {
                manha: {
                    segunda: "img/cronograma/1ano/segunda.png",
                    terca: "img/cronograma/1ano/terça.png",
                    quarta: "img/cronograma/1ano/quarta.png",
                    quinta: "img/cronograma/1ano/quinta.png",
                    sexta: "img/cronograma/1ano/sexta.png"
                }
            },
            "2A": {
                manha: {
                    segunda: "img/cronograma/2ano/segunda.png",
                    terca: "img/cronograma/2ano/terça.png",
                    quarta: "img/cronograma/2ano/quarta.png",
                    quinta: "img/cronograma/2ano/quinta.png",
                    sexta: "img/cronograma/2ano/sexta.png"
                }
            },
            "3A": {
                manha: {
                    segunda: "img/cronograma/3ano/segunda.png",
                    terca: "img/cronograma/3ano/terça.png",
                    quarta: "img/cronograma/3ano/quarta.png",
                    quinta: "img/cronograma/3ano/quinta.png",
                    sexta: "img/cronograma/3ano/sexta.png"
                }
            }
        };
        
        // Tentar encontrar o caminho da imagem
        let caminho;
        try {
            caminho = imagens[turma][periodo][dia];
        } catch (error) {
            console.error('Erro ao buscar imagem:', error);
            caminho = null;
        }
        
        console.log('Caminho encontrado:', caminho);
        
        if (!caminho) {
            mostrarErro('Programação não encontrada para essa combinação.');
            return;
        }
        
        // Carregar a imagem
        carregarImagem(caminho);
    });
    
    function mostrarErro(mensagem) {
        mensagemErro.textContent = mensagem;
        mensagemErro.style.display = 'block';
    }
    
    function carregarImagem(caminho) {
        // Criar uma nova imagem para testar se existe
        const testImage = new Image();
        
        testImage.onload = function() {
            // Imagem existe, mostrar na tela
            imgResultado.src = caminho;
            imgResultado.style.display = 'block';
            imgResultado.alt = `Programação ${document.getElementById('turma').value} - ${document.getElementById('dia').value}`;
        };
        
        testImage.onerror = function() {
            // Imagem não encontrada no servidor
            mostrarErro('A imagem da programação não foi encontrada no servidor.');
        };
        
        testImage.src = caminho;
    }
    
    // Adicionar validação em tempo real
    const selects = document.querySelectorAll('select');
    selects.forEach(select => {
        select.addEventListener('change', function() {
            // Esconder resultados quando mudar alguma seleção
            imgResultado.style.display = 'none';
            mensagemErro.style.display = 'none';
        });
    });
});
// animation.js - Animação de entrada para todas as páginas

document.addEventListener('DOMContentLoaded', function() {
    // Seleciona todos os elementos com a classe 'reveal'
    const reveals = document.querySelectorAll('.reveal');
    
    // Função para verificar se um elemento está visível na tela
    function checkVisibility() {
        const windowHeight = window.innerHeight;
        const revealPoint = 150; // Ponto onde a animação começa (150px do topo)
        
        reveals.forEach(element => {
            const elementTop = element.getBoundingClientRect().top;
            
            // Se o elemento está visível na tela
            if (elementTop < windowHeight - revealPoint) {
                element.classList.add('active');
            } else {
                // Opcional: remover a classe se quiser que a animação repita
                // element.classList.remove('active');
            }
        });
    }
    
    // Verificar visibilidade quando a página carrega
    checkVisibility();
    
    // Verificar visibilidade ao rolar a página
    window.addEventListener('scroll', checkVisibility);
    
    // Verificar visibilidade ao redimensionar a janela
    window.addEventListener('resize', checkVisibility);
    
    // Animar elementos imediatamente visíveis após um pequeno delay
    setTimeout(() => {
        checkVisibility();
    }, 100);
});