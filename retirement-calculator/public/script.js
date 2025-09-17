document.getElementById('calculatorForm').addEventListener('submit', (e) => {
    e.preventDefault();
    
    const currentAge = parseInt(document.getElementById('currentAge').value);
    const retirementAge = parseInt(document.getElementById('retirementAge').value);
    const currentSavings = parseFloat(document.getElementById('currentSavings').value);
    const monthlyContribution = parseFloat(document.getElementById('monthlyContribution').value);
    const expectedReturn = parseFloat(document.getElementById('expectedReturn').value);
    
    if (retirementAge <= currentAge) {
        showError('A idade de aposentadoria deve ser maior que a idade atual');
        return;
    }
    
    try {
        const result = calculateRetirement(currentAge, retirementAge, currentSavings, monthlyContribution, expectedReturn);
        displayResults(result);
    } catch (error) {
        showError('Erro no cálculo: ' + error.message);
    }
});

function calculateRetirement(currentAge, retirementAge, currentSavings, monthlyContribution, expectedReturn) {
    const yearsToRetirement = retirementAge - currentAge;
    const monthsToRetirement = yearsToRetirement * 12;
    const monthlyRate = expectedReturn / 100 / 12;

    // Valor futuro dos investimentos atuais
    const futureValueCurrent = currentSavings * Math.pow(1 + monthlyRate, monthsToRetirement);
    
    // Valor futuro das contribuições mensais
    const futureValueContributions = monthlyContribution * 
        ((Math.pow(1 + monthlyRate, monthsToRetirement) - 1) / monthlyRate);
    
    const totalSavings = futureValueCurrent + futureValueContributions;
    
    // Renda mensal estimada (4% rule)
    const monthlyIncome = totalSavings * 0.04 / 12;

    return {
        yearsToRetirement,
        totalSavings: Math.round(totalSavings),
        monthlyIncome: Math.round(monthlyIncome),
        futureValueCurrent: Math.round(futureValueCurrent),
        futureValueContributions: Math.round(futureValueContributions)
    };
}

function displayResults(data) {
    const resultsDiv = document.getElementById('results');
    
    resultsDiv.innerHTML = `
        <h2>📊 Resultados da Simulação</h2>
        
        <div class="result-item">
            <h3>⏰ Anos até a aposentadoria</h3>
            <div class="value">${data.yearsToRetirement} anos</div>
        </div>
        
        <div class="result-item">
            <h3>💰 Total acumulado</h3>
            <div class="value">R$ ${data.totalSavings.toLocaleString('pt-BR')}</div>
        </div>
        
        <div class="result-item">
            <h3>📈 Renda mensal estimada</h3>
            <div class="value">R$ ${data.monthlyIncome.toLocaleString('pt-BR')}</div>
            <small>Baseado na regra dos 4%</small>
        </div>
        
        <div class="result-item">
            <h3>🏦 Valor futuro da poupança atual</h3>
            <div class="value">R$ ${data.futureValueCurrent.toLocaleString('pt-BR')}</div>
        </div>
        
        <div class="result-item">
            <h3>📊 Valor futuro das contribuições</h3>
            <div class="value">R$ ${data.futureValueContributions.toLocaleString('pt-BR')}</div>
        </div>
    `;
    
    resultsDiv.style.display = 'block';
}

function showError(message) {
    const resultsDiv = document.getElementById('results');
    resultsDiv.innerHTML = `<div class="error">❌ ${message}</div>`;
    resultsDiv.style.display = 'block';
}