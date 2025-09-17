// Calculadora de Custos AWS - Arquitetura Corrigida

function calculateAWSCosts() {
    console.log('💰 Calculadora de Custos AWS - Calculadora de Aposentadoria\n');

    // Cenários de uso
    const scenarios = {
        small: {
            name: 'Pequeno (1.000 usuários/mês)',
            users: 1000,
            pageViews: 5000,
            dataTransfer: 0.5, // GB
        },
        medium: {
            name: 'Médio (10.000 usuários/mês)', 
            users: 10000,
            pageViews: 50000,
            dataTransfer: 5, // GB
        },
        large: {
            name: 'Grande (100.000 usuários/mês)',
            users: 100000,
            pageViews: 500000,
            dataTransfer: 50, // GB
        }
    };

    // Preços AWS (região us-east-1, dezembro 2024)
    const pricing = {
        s3: {
            storage: 0.023, // por GB/mês
            requests: 0.0004, // por 1000 requests GET
        },
        cloudfront: {
            dataTransfer: 0.085, // por GB (primeiros 10TB)
            requests: 0.0075, // por 10.000 requests
        },
        route53: {
            hostedZone: 0.50, // por hosted zone/mês
            queries: 0.40, // por milhão de queries
        }
    };

    Object.entries(scenarios).forEach(([key, scenario]) => {
        console.log(`📊 ${scenario.name}`);
        console.log('─'.repeat(50));

        // S3 Custos
        const s3Storage = 0.1 * pricing.s3.storage; // 100MB de arquivos
        const s3Requests = (scenario.pageViews / 1000) * pricing.s3.requests;
        const s3Total = s3Storage + s3Requests;

        // CloudFront Custos
        const cfDataTransfer = scenario.dataTransfer * pricing.cloudfront.dataTransfer;
        const cfRequests = (scenario.pageViews / 10000) * pricing.cloudfront.requests;
        const cfTotal = cfDataTransfer + cfRequests;

        // Route 53 Custos (opcional)
        const r53HostedZone = pricing.route53.hostedZone;
        const r53Queries = (scenario.pageViews / 1000000) * pricing.route53.queries;
        const r53Total = r53HostedZone + r53Queries;

        // Total
        const monthlyTotal = s3Total + cfTotal;
        const monthlyTotalWithDomain = monthlyTotal + r53Total;

        console.log(`S3 Storage (100MB):           $${s3Storage.toFixed(3)}`);
        console.log(`S3 Requests:                  $${s3Requests.toFixed(3)}`);
        console.log(`CloudFront Data Transfer:     $${cfDataTransfer.toFixed(3)}`);
        console.log(`CloudFront Requests:          $${cfRequests.toFixed(3)}`);
        console.log(`Route 53 (opcional):          $${r53Total.toFixed(3)}`);
        console.log('─'.repeat(30));
        console.log(`💰 Total sem domínio:         $${monthlyTotal.toFixed(2)}/mês`);
        console.log(`💰 Total com domínio:         $${monthlyTotalWithDomain.toFixed(2)}/mês`);
        console.log(`📈 Custo por usuário:         $${(monthlyTotal / scenario.users * 1000).toFixed(3)}/1000 usuários`);
        console.log('');
    });

    // Free Tier
    console.log('🎁 AWS Free Tier (primeiros 12 meses):');
    console.log('─'.repeat(50));
    console.log('S3: 5GB armazenamento + 20.000 GET requests');
    console.log('CloudFront: 1TB data transfer + 10M requests');
    console.log('Route 53: 1 hosted zone (não incluído no free tier)');
    console.log('💰 Custo Free Tier: $0.50/mês (apenas Route 53)');
    console.log('');

    // Otimizações
    console.log('⚡ Otimizações de Custo:');
    console.log('─'.repeat(50));
    console.log('1. Usar apenas S3 + CloudFront (sem Route 53): -$0.50/mês');
    console.log('2. Comprimir arquivos (gzip): -30% data transfer');
    console.log('3. Cache longo no CloudFront: -50% requests S3');
    console.log('4. Usar S3 Intelligent Tiering: -20% storage');
    console.log('');

    // Comparação com concorrentes
    console.log('🏆 Comparação com Concorrentes (cenário médio):');
    console.log('─'.repeat(50));
    console.log('AWS (nossa arquitetura):      $0.50/mês');
    console.log('Netlify:                      $19/mês');
    console.log('Vercel:                       $20/mês');
    console.log('GitHub Pages:                 $0/mês (limitado)');
    console.log('💡 AWS é 97% mais barato que alternativas pagas!');
}

// Executar se rodando no Node.js
if (typeof module !== 'undefined' && module.exports) {
    calculateAWSCosts();
} else {
    // Disponibilizar no browser
    window.calculateAWSCosts = calculateAWSCosts;
}