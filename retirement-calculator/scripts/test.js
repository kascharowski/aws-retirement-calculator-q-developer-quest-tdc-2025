// Testes da Calculadora de Aposentadoria

function runTests() {
    console.log('🧪 Iniciando testes da calculadora...\n');
    
    let passed = 0;
    let failed = 0;

    // Teste 1: Cálculo básico
    try {
        const result1 = calculateRetirement(30, 65, 10000, 1000, 8);
        assert(result1.yearsToRetirement === 35, 'Anos até aposentadoria');
        assert(result1.totalSavings > 0, 'Total de poupança positivo');
        assert(result1.monthlyIncome > 0, 'Renda mensal positiva');
        console.log('✅ Teste 1: Cálculo básico - PASSOU');
        passed++;
    } catch (error) {
        console.log('❌ Teste 1: Cálculo básico - FALHOU:', error.message);
        failed++;
    }

    // Teste 2: Sem poupança inicial
    try {
        const result2 = calculateRetirement(25, 60, 0, 500, 6);
        assert(result2.futureValueCurrent === 0, 'Valor futuro da poupança atual deve ser 0');
        assert(result2.futureValueContributions > 0, 'Valor das contribuições deve ser positivo');
        console.log('✅ Teste 2: Sem poupança inicial - PASSOU');
        passed++;
    } catch (error) {
        console.log('❌ Teste 2: Sem poupança inicial - FALHOU:', error.message);
        failed++;
    }

    // Teste 3: Valores altos
    try {
        const result3 = calculateRetirement(40, 65, 100000, 5000, 10);
        assert(result3.totalSavings > 1000000, 'Total deve ser maior que 1 milhão');
        console.log('✅ Teste 3: Valores altos - PASSOU');
        passed++;
    } catch (error) {
        console.log('❌ Teste 3: Valores altos - FALHOU:', error.message);
        failed++;
    }

    // Teste 4: Retorno baixo
    try {
        const result4 = calculateRetirement(50, 65, 50000, 2000, 2);
        assert(result4.monthlyIncome > 0, 'Renda mensal deve ser positiva mesmo com retorno baixo');
        console.log('✅ Teste 4: Retorno baixo - PASSOU');
        passed++;
    } catch (error) {
        console.log('❌ Teste 4: Retorno baixo - FALHOU:', error.message);
        failed++;
    }

    // Teste 5: Fórmula de juros compostos
    try {
        const result5 = calculateRetirement(30, 40, 1000, 0, 10);
        const expected = 1000 * Math.pow(1.1, 10); // 10 anos, 10% ao ano
        const tolerance = expected * 0.01; // 1% de tolerância
        assert(Math.abs(result5.futureValueCurrent - Math.round(expected)) < tolerance, 
               'Fórmula de juros compostos');
        console.log('✅ Teste 5: Fórmula de juros compostos - PASSOU');
        passed++;
    } catch (error) {
        console.log('❌ Teste 5: Fórmula de juros compostos - FALHOU:', error.message);
        failed++;
    }

    console.log(`\n📊 Resultados dos testes:`);
    console.log(`✅ Passou: ${passed}`);
    console.log(`❌ Falhou: ${failed}`);
    console.log(`📈 Taxa de sucesso: ${(passed / (passed + failed) * 100).toFixed(1)}%`);

    return failed === 0;
}

function assert(condition, message) {
    if (!condition) {
        throw new Error(message);
    }
}

// Função da calculadora (copiada do script.js)
function calculateRetirement(currentAge, retirementAge, currentSavings, monthlyContribution, expectedReturn) {
    const yearsToRetirement = retirementAge - currentAge;
    const monthsToRetirement = yearsToRetirement * 12;
    const monthlyRate = expectedReturn / 100 / 12;

    const futureValueCurrent = currentSavings * Math.pow(1 + monthlyRate, monthsToRetirement);
    
    const futureValueContributions = monthlyContribution * 
        ((Math.pow(1 + monthlyRate, monthsToRetirement) - 1) / monthlyRate);
    
    const totalSavings = futureValueCurrent + futureValueContributions;
    const monthlyIncome = totalSavings * 0.04 / 12;

    return {
        yearsToRetirement,
        totalSavings: Math.round(totalSavings),
        monthlyIncome: Math.round(monthlyIncome),
        futureValueCurrent: Math.round(futureValueCurrent),
        futureValueContributions: Math.round(futureValueContributions)
    };
}

// Executar testes se rodando no Node.js
if (typeof module !== 'undefined' && module.exports) {
    runTests();
}