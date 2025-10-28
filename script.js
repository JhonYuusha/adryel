document.addEventListener('DOMContentLoaded', () => {
    const chatMessages = document.getElementById('chat-messages');
    const chatButtonsContainer = document.getElementById('chat-buttons');
    const userInput = document.getElementById('user-input');
    const sendButton = document.getElementById('send-button');

    // Estado para manter o contexto antes do erro
    let currentState = 'welcome';
    let previousState = 'welcome'; // Armazena o estado anterior
    let chatStarted = false; 

    const flow = {
        'welcome': {
            isWelcome: true,
            message: 'No que você está pensando hoje?',
            initialText: 'Olá! Seja bem-vindo(a) à Concessionária AutoPrime. Como posso te ajudar hoje?',
            options: [
                { text: 'Fazer Test Drive', next: 'fazer_test_drive' },
                { text: 'Ver Carros Disponíveis', next: 'ver_carros_disponiveis' }
            ]
        },

        'start': {
            message: 'Olá! Seja bem-vindo(a) à Concessionária AutoPrime. Como posso te ajudar?',
            options: [
                { text: 'Fazer Test Drive', next: 'fazer_test_drive' },
                { text: 'Ver Carros Disponíveis', next: 'ver_carros_disponiveis' }
            ]
        },
        
        // --- Fluxo de Test Drive e Agendamento ---
        
        'fazer_test_drive': {
            message: 'Perfeito! Qual de nossos modelos você gostaria de fazer o test drive?',
            options: [
                { text: 'Agendar um horário', next: 'agendar' },
                { text: 'Ver carros disponíveis', next: 'ver_carros_disponiveis' }
            ]
        },
        
        'agendar': {
            message: 'Agendamento de test drive: Deseja agendar ou exibir um orçamento?',
            options: [
                { text: 'Agendar', next: 'confirmacao_horario' },
                { text: 'Orçamento', next: 'solicitar_orcamento' } 
            ]
        },

        'confirmacao_horario': {
            message: 'Excelente! Nossos horários disponíveis são **10h**, **12h** ou **15h**. Qual você prefere?',
            options: [
                { text: '10h', next: 'confirmar_agendamento' },
                { text: '12h', next: 'confirmar_agendamento' },
                { text: '15h', next: 'confirmar_agendamento' }
            ]
        },

        'confirmar_agendamento': {
            message: 'Posso confirmar o seu agendamento?',
            options: [
                { text: 'Sim, pode confirmar', next: 'agendamento_ok' },
                { text: 'Não', next: 'erro_cancelar' }
            ]
        },

        'agendamento_ok': {
            message: 'Tudo certo! Irei consultar se a AutoPrime está em contato. Posso te ajudar em mais alguma coisa?',
            options: [
                { text: 'Simulação de Financiamento', next: 'simulacao_financiamento' },
                { text: 'Ver Carros Disponíveis', next: 'ver_carros_disponiveis' },
                { text: 'Encerrar Atendimento', next: 'encerrar' }
            ]
        },
        
        // --- Fluxo de Carros Disponíveis ---
        
        'ver_carros_disponiveis': {
            message: 'Temos carros **novos** e **seminovos**. Qual tipo você quer ver?',
            options: [
                { text: 'Carros Novos', next: 'carros_novos' },
                { text: 'Carros Seminovos', next: 'carros_seminovos' }
            ]
        },

        'carros_novos': {
            message: 'Nossos modelos novos são:\n- **AutoPrime City 1.0**\n- **AutoPrime SUV Turbo**\n- **AutoPrime Sport 2.0**\n\nDeseja saber mais detalhes de algum deles?',
            options: [
                { text: 'City 1.0', next: 'detalhes_veiculo_city' },
                { text: 'SUV Turbo', next: 'detalhes_veiculo_suv' },
                { text: 'Sport 2.0', next: 'detalhes_veiculo_sport' },
                { text: 'Voltar ao Início', next: 'start' }
            ]
        },
        
        'carros_seminovos': {
            message: 'Aqui estão alguns seminovos disponíveis:\n- **City 2023 - R$ 65.000**\n- **SUV Turbo 2021 - R$ 95.000**\n\nQuer ver mais detalhes de algum modelo?',
            options: [
                { text: 'City 2023', next: 'detalhes_veiculo_city_s' },
                { text: 'SUV Turbo 2021', next: 'detalhes_veiculo_suv_s' },
                { text: 'Voltar ao Início', next: 'start' }
            ]
        },
        
        'detalhes_veiculo_city': {
            message: 'O modelo **City 1.0** está por **R$ 85.000** à vista. Deseja que um consultor entre em contato ou simule o financiamento?',
            options: [
                { text: 'Simular Financiamento', next: 'simulacao_financiamento' },
                { text: 'Falar com Consultor', next: 'contato_consultor' }
            ]
        },
        
        'detalhes_veiculo_suv': {
            message: 'O modelo **SUV Turbo** está por **R$ 120.000** à vista. Deseja que um consultor entre em contato ou simule o financiamento?',
            options: [
                { text: 'Simular Financiamento', next: 'simulacao_financiamento' },
                { text: 'Falar com Consultor', next: 'contato_consultor' }
            ]
        },

        'detalhes_veiculo_sport': {
            message: 'O modelo **Sport 2.0** está por **R$ 140.000** à vista. Deseja que um consultor entre em contato ou simule o financiamento?',
            options: [
                { text: 'Simular Financiamento', next: 'simulacao_financiamento' },
                { text: 'Falar com Consultor', next: 'contato_consultor' }
            ]
        },

        'detalhes_veiculo_city_s': {
            message: 'O modelo **City 2023** (Seminovo) está por **R$ 65.000** à vista. Deseja que um consultor entre em contato ou simule o financiamento?',
            options: [
                { text: 'Simular Financiamento', next: 'simulacao_financiamento' },
                { text: 'Falar com Consultor', next: 'contato_consultor' }
            ]
        },

        'detalhes_veiculo_suv_s': {
            message: 'O modelo **SUV Turbo 2021** (Seminovo) está por **R$ 95.000** à vista. Deseja que um consultor entre em contato ou simule o financiamento?',
            options: [
                { text: 'Simular Financiamento', next: 'simulacao_financiamento' },
                { text: 'Falar com Consultor', next: 'contato_consultor' }
            ]
        },
        
        // --- Fluxo de Financiamento ---

        'simulacao_financiamento': {
            message: 'Qual valor de entrada você deseja dar (em reais)?',
            options: [
                { text: 'R$ 10.000', next: 'resultado_simulacao' },
                { text: 'R$ 20.000', next: 'resultado_simulacao' }
            ]
        },

        'resultado_simulacao': {
            message: 'Com entrada de R$ 10.000 e financiamento ficaria em **48x de R$ 1.250,00**. Deseja prosseguir com a proposta?',
            options: [
                { text: 'Sim, quero prosseguir', next: 'prosseguir_proposta' },
                { text: 'Não, obrigado', next: 'encerrar' }
            ]
        },
        
        'prosseguir_proposta': {
             message: 'Para enviarmos o orçamento, preciso de algumas informações. Você quer pagar **à vista** ou **financiado**?',
             options: [
                { text: 'Financiado', next: 'simulacao_financiamento' },
                { text: 'À vista', next: 'solicitar_orcamento' }
            ]
        },
        
        'solicitar_orcamento': {
            message: 'Para organizar a vista, por favor, envie seu nome completo e telefone de contato. Deseja que eu envie um email para a concessionária?',
            options: [
                { text: 'Sim, enviar e-mail', next: 'contato_consultor' },
                { text: 'Não, obrigado', next: 'encerrar' }
            ]
        },
        
        'contato_consultor': {
            message: 'Enviaremos uma confirmação por e-mail. Deseja rever nosso agendamento ou simular o financiamento?',
            options: [
                { text: 'Rever Agendamento', next: 'confirmacao_horario' },
                { text: 'Simular Financiamento', next: 'simulacao_financiamento' },
                { text: 'Encerrar Atendimento', next: 'encerrar' }
            ]
        },
        
        // --- Fluxo de Encerramento e Erro ---

        'encerrar': {
            message: 'A Concessionária AutoPrime agradece seu contato! Esperamos te ver em breve. Tenha um ótimo dia!',
            options: [
                { text: 'Voltar ao Início', next: 'start' }
            ]
        },

        'erro_cancelar': {
            message: 'Tudo bem, cancelamos o agendamento. Em que mais posso ajudar?',
            options: [
                { text: 'Fazer Test Drive', next: 'fazer_test_drive' },
                { text: 'Ver Carros Disponíveis', next: 'ver_carros_disponiveis' }
            ]
        },

        'fallback': {
            // A mensagem real será injetada no handleBotResponse com base no previousState
            message: 'Desculpe, não entendi o que você disse. Por favor, tente novamente selecionando uma das opções ou digitando uma frase mais clara sobre **Test Drive**, **Financiamento** ou **Carros Disponíveis**.'
        }
    };

    // --- Funções de Utilitário ---

    function processTextFormatting(text) {
        let formattedText = text.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
        formattedText = formattedText.replace(/\n/g, '<br>');
        formattedText = formattedText.replace(
            /\[([^|]+)\|([^\]]+)\]/g, 
            '<a href="$2" target="_blank" class="chat-link">$1</a>'
        );
        return formattedText;
    }

    function getIntentByKeywords(text) {
        const lowerText = text.toLowerCase();
        const intentMap = {
            'fazer_test_drive': ['test drive', 'teste', 'dirigir', 'marcar hora', 'agendar', 'horario', 'data'],
            'ver_carros_disponiveis': ['carro', 'modelo', 'disponivel', 'novo', 'seminovo', 'detalhe', 'ver', 'veiculo'],
            'simulacao_financiamento': ['financiamento', 'parcela', 'entrada', 'simular', 'juros', 'valor', 'avista'],
            'encerrar': ['obrigado', 'tchau', 'encerra', 'resolvi', 'nao preciso']
        };

        for (const [intent, keywords] of Object.entries(intentMap)) {
            const found = keywords.some(keyword => lowerText.includes(keyword));
            if (found) {
                return intent; 
            }
        }
        return null; 
    }

    // --- Funções de Manipulação do DOM (Mantidas/Adaptadas) ---

    function addMessage(text, sender) {
        if (!chatStarted) {
            chatMessages.innerHTML = '';
            chatStarted = true;
        }

        const container = document.createElement('div');
        container.classList.add('message-container', `${sender}-message`);

        const content = document.createElement('div');
        content.classList.add('message-content');
        
        const bubble = document.createElement('div');
        bubble.classList.add('message-bubble');
        bubble.innerHTML = processTextFormatting(text);

        content.appendChild(bubble);
        container.appendChild(content);
        chatMessages.appendChild(container);
        
        chatMessages.scrollTop = chatMessages.scrollHeight;
    }
    
    function renderWelcomeScreen(response) {
        chatMessages.innerHTML = `
            <div class="welcome-message">
                <h2 class="bot-name-large">AutoPrime Assistente</h2>
                <p class="welcome-text">${response.initialText}</p>
            </div>
        `;
        
        renderOptions(response.options, true); 
        userInput.placeholder = "Pergunte alguma coisa ou escolha uma opção...";
    }

    function renderOptions(options) {
        chatButtonsContainer.innerHTML = '';
        if (options && options.length > 0) {
            options.forEach(option => {
                const button = document.createElement('button');
                button.classList.add('option-button');
                button.textContent = option.text;
                
                button.addEventListener('click', () => {
                    handleOptionClick(option.text, option.next);
                });
                
                chatButtonsContainer.appendChild(button);
            });
        }
    }
    
    function disableOptions() {
        chatButtonsContainer.innerHTML = '';
    }
    
    // --- Lógica da Conversa ---

    function startChat() {
        chatMessages.innerHTML = '';
        chatStarted = false;
        currentState = 'welcome';
        previousState = 'welcome';
        renderWelcomeScreen(flow['welcome']);
    }
    
    function handleOptionClick(userText, nextStateId) {
        disableOptions();
        
        if (nextStateId === 'start') {
            startChat();
            return;
        }
        
        // Antes de mudar o estado, salve o estado atual como previousState
        previousState = currentState;
        
        if (currentState === 'welcome') {
            currentState = 'start';
            addMessage(userText, 'user');
        } else {
            addMessage(userText, 'user');
        }
        
        currentState = nextStateId;
        
        setTimeout(() => {
            const nextStep = flow[currentState];
            if (nextStep) {
                handleBotResponse(nextStep);
            } else {
                handleBotResponse(flow['fallback']);
            }
        }, 500);
    }

    function handleBotResponse(response) {
        // Lógica para o Fallback: Repetir a última pergunta/opções
        if (response === flow['fallback']) {
            // O estado atual (currentState) ainda é onde o erro ocorreu.
            // Para repetir a pergunta, usamos o estado anterior (previousState).
            const lastRelevantState = previousState;
            const lastRelevantFlow = flow[lastRelevantState] || flow['start']; // Garante que não trava
            
            // Mensagem de erro + a repetição da pergunta
            const fallbackMessage = `${flow['fallback'].message}\n\n**Repetindo:** ${lastRelevantFlow.message}`;
            
            addMessage(fallbackMessage, 'bot');
            renderOptions(lastRelevantFlow.options);
            
            // O estado atual precisa voltar para o estado relevante para que o próximo input seja interpretado
            currentState = lastRelevantState;
            userInput.focus();
            return; // Sai da função após o tratamento do fallback
        }
        
        addMessage(response.message, 'bot');
        renderOptions(response.options);
        userInput.focus();
        
        // Reset de estados após conclusão/encerramento
        if (currentState === 'encerrar' || currentState === 'erro_cancelar' || currentState === 'agendamento_ok') {
             // Quando o fluxo termina, o próximo input deve ser tratado como um início de conversa
             // Mas não mudamos o currentState para 'start' aqui para que o Fallback funcione,
             // apenas resetamos o previousState para o próximo turno.
             previousState = 'start';
        } else {
             // Se o estado não é de encerramento, o currentState é o estado mais relevante
             previousState = currentState;
        }
    }

    function handleTextSubmission() {
        const text = userInput.value.trim();
        if (!text) return;

        addMessage(text, 'user');
        userInput.value = '';
        disableOptions();
        
        const lowerText = text.toLowerCase();
        
        // Salva o estado atual antes de processar a intenção
        // Se a intenção for não reconhecida, o previousState será o estado atual, permitindo a repetição
        previousState = currentState;
        
        let handledByContext = false;

        // --- Lógica de Continuação de Fluxo (Sim/Não e Respostas Específicas) ---
        
        // 1. CONFIRMAÇÃO HORÁRIO
        if (currentState === 'confirmacao_horario') {
            if (lowerText.includes('10h') || lowerText.includes('dez')) {
                currentState = 'confirmar_agendamento';
                handledByContext = true;
            } else if (lowerText.includes('12h') || lowerText.includes('doze') || lowerText.includes('meio dia')) {
                currentState = 'confirmar_agendamento';
                handledByContext = true;
            } else if (lowerText.includes('15h') || lowerText.includes('quinze') || lowerText.includes('tres')) {
                currentState = 'confirmar_agendamento';
                handledByContext = true;
            }
        }
        
        // 2. CONFIRMAR AGENDAMENTO
        else if (currentState === 'confirmar_agendamento') {
            if (lowerText.includes('sim') || lowerText.includes('confirmar') || lowerText.includes('quero')) {
                currentState = 'agendamento_ok';
                handledByContext = true;
            } else if (lowerText.includes('não') || lowerText.includes('nao') || lowerText.includes('cancelar')) {
                currentState = 'erro_cancelar';
                handledByContext = true;
            }
        }
        
        // 3. SIMULAÇÃO DE FINANCIAMENTO
        else if (currentState === 'simulacao_financiamento') {
            const entradaRegex = /(\d{1,3}(?:\.?\d{3})*)/; 
            const match = lowerText.match(entradaRegex);

            if (match) {
                 const valorEntrada = parseInt(match[1].replace(/\./g, '').replace(/,/g, ''), 10);
                 if (valorEntrada >= 100) { 
                     currentState = 'resultado_simulacao';
                     handledByContext = true;
                 }
            }
        }
        
        // 4. RESULTADO SIMULAÇÃO
        else if (currentState === 'resultado_simulacao') {
            if (lowerText.includes('sim') || lowerText.includes('prosseguir') || lowerText.includes('aceitar')) {
                currentState = 'prosseguir_proposta';
                handledByContext = true;
            } else if (lowerText.includes('não') || lowerText.includes('nao') || lowerText.includes('cancelar')) {
                currentState = 'encerrar';
                handledByContext = true;
            }
        }

        // 5. PROSSEGUIR PROPOSTA
        else if (currentState === 'prosseguir_proposta') {
            if (lowerText.includes('financiado') || lowerText.includes('parcelar')) {
                currentState = 'simulacao_financiamento';
                handledByContext = true;
            } else if (lowerText.includes('vista') || lowerText.includes('dinheiro') || lowerText.includes('cheque')) {
                currentState = 'solicitar_orcamento'; 
                handledByContext = true;
            }
        }

        // 6. SOLICITAR ORÇAMENTO
        else if (currentState === 'solicitar_orcamento') {
             if (lowerText.includes('sim') || lowerText.includes('enviar') || lowerText.includes('quero')) {
                currentState = 'contato_consultor'; 
                handledByContext = true;
            } else if (lowerText.includes('não') || lowerText.includes('nao') || lowerText.includes('cancelar')) {
                currentState = 'encerrar';
                handledByContext = true;
            } else if (lowerText.length > 5 && (lowerText.includes('nome') || lowerText.includes('telefone') || lowerText.includes('email'))) {
                currentState = 'contato_consultor'; 
                handledByContext = true;
            }
        }
        
        // --- Lógica de Início de Fluxo (Palavras-chave, se não foi tratado por contexto) ---
        
        let nextFlow;
        let nextStateId;

        if (handledByContext) {
            nextFlow = flow[currentState];
            
        } else {
            const detectedIntent = getIntentByKeywords(text);
            const greetings = ['oi', 'olá', 'ola', 'bom dia', 'boa tarde', 'boa noite', 'ajuda', 'preciso de ajuda', 'suporte', 'concessionaria', 'autprime'];
            const isGreeting = greetings.some(g => lowerText.includes(g));

            if (detectedIntent) {
                nextStateId = detectedIntent;
                nextFlow = flow[nextStateId];
                currentState = nextStateId; 
                
            } else if (isGreeting || currentState === 'welcome' || currentState === 'start') {
                nextStateId = 'start';
                nextFlow = flow[nextStateId];
                currentState = nextStateId; 
                
            } else {
                // FALLBACK: Não entendeu nem por contexto nem por palavra-chave
                nextFlow = flow['fallback'];
                currentState = previousState; 
            }
        }
        
        // O bot responde
        setTimeout(() => {
            handleBotResponse(nextFlow);
        }, 800);
    }
    
    // --- Event Listeners ---

    startChat();

    sendButton.addEventListener('click', handleTextSubmission);

    userInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            e.preventDefault(); 
            handleTextSubmission();
        }
    });

});