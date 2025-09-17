# 💰 Calculadora de Aposentadoria

Aplicação web para cálculo de aposentadoria com arquitetura AWS resiliente seguindo o Well-Architected Framework.

## 📋 Funcionalidades

- 💰 Cálculo de aposentadoria baseado em juros compostos
- 📊 Projeção de renda mensal na aposentadoria
- 📈 Análise de valor futuro de investimentos
- 🎯 Interface intuitiva e responsiva

## 🏗️ Arquitetura AWS Proposta

### Diagrama de Arquitetura

```mermaid
graph TB
    subgraph "Users"
        U[Usuários]
    end
    
    subgraph "Edge & CDN"
        CF[CloudFront]
        R53[Route 53]
    end
    
    subgraph "Storage & Compute"
        S3[S3 Static Website]
    end
    
    subgraph "Monitoring (Opcional)"
        CW[CloudWatch]
    end
    
    U --> R53
    R53 --> CF
    CF --> S3
    
    CW --> CF
    CW --> S3
    
    style CF fill:#ff9900
    style LAMBDA fill:#ff9900
    style DDB fill:#ff9900
    style S3 fill:#ff9900
```

## 🏛️ Well-Architected Framework

### 1. Excelência Operacional
- **CloudWatch**: Monitoramento e logs centralizados
- **AWS X-Ray**: Rastreamento distribuído
- **CloudFormation**: Infraestrutura como código
- **CodePipeline**: CI/CD automatizado

### 2. Segurança
- **IAM**: Controle de acesso granular
- **AWS WAF**: Proteção contra ataques web
- **CloudFront**: Proteção DDoS
- **Secrets Manager**: Gerenciamento de credenciais

### 3. Confiabilidade
- **Multi-AZ**: Distribuição em múltiplas zonas
- **Auto Scaling**: Escalabilidade automática
- **DynamoDB**: Banco NoSQL gerenciado
- **Lambda**: Computação serverless resiliente

### 4. Eficiência de Performance
- **CloudFront**: CDN global
- **Lambda**: Execução sob demanda
- **DynamoDB**: Latência de milissegundos
- **API Gateway**: Cache de respostas

### 5. Otimização de Custos
- **Serverless**: Pagamento por uso
- **S3 Intelligent Tiering**: Otimização automática
- **Reserved Instances**: Para cargas previsíveis
- **Cost Explorer**: Monitoramento de custos

### 6. Sustentabilidade
- **Serverless**: Menor pegada de carbono
- **Regiões verdes**: Uso de energia renovável
- **Otimização de recursos**: Eficiência energética

## 💵 Estimativa de Custos Mensais (Arquitetura Atual)

### Arquitetura Otimizada: S3 + CloudFront

| Cenário | Usuários/Mês | Custo sem Domínio | Custo com Domínio |
|---------|---------------|-------------------|-------------------|
| **Pequeno** | 1.000 | $0.05/mês | $0.55/mês |
| **Médio** | 10.000 | $0.48/mês | $1.00/mês |
| **Grande** | 100.000 | $4.83/mês | $5.53/mês |

### Detalhamento de Custos (Cenário Médio)

| Serviço | Especificação | Custo Mensal |
|---------|---------------|-------------|
| **S3 Storage** | 100MB arquivos | $0.002 |
| **S3 Requests** | 50.000 GET requests | $0.020 |
| **CloudFront Transfer** | 5GB data transfer | $0.425 |
| **CloudFront Requests** | 50.000 requests | $0.037 |
| **Route 53** | Hosted zone + queries | $0.520 |

**Total: $0.48/mês (sem domínio) | $1.00/mês (com domínio)**

### 🎁 AWS Free Tier (Primeiros 12 meses)
- **S3**: 5GB storage + 20.000 requests
- **CloudFront**: 1TB transfer + 10M requests  
- **Custo Free Tier**: $0.50/mês (apenas Route 53)

### 🏆 Comparação com Concorrentes
- **AWS**: $0.50/mês
- **Netlify**: $19/mês
- **Vercel**: $20/mês
- **GitHub Pages**: $0/mês (limitado)

**💡 AWS é 97% mais barato que alternativas pagas!**

## 🚀 Como Executar Localmente

```bash
# Instalar dependências
npm install

# Executar aplicação
npm start

# Acessar aplicação
http://localhost:3000
```

## 📊 Fórmulas Utilizadas

### Valor Futuro dos Investimentos Atuais
```
FV = PV × (1 + r)^n
```

### Valor Futuro das Contribuições Mensais
```
FV = PMT × [((1 + r)^n - 1) / r]
```

### Renda Mensal Estimada (Regra dos 4%)
```
Renda Mensal = Total Acumulado × 0.04 / 12
```

Onde:
- **PV**: Valor presente (poupança atual)
- **PMT**: Pagamento mensal (contribuição)
- **r**: Taxa de retorno mensal
- **n**: Número de meses até aposentadoria

## 🔧 Deploy na AWS

### 1. Infraestrutura (CloudFormation)
```bash
aws cloudformation create-stack \
  --stack-name retirement-calculator \
  --template-body file://infrastructure.yaml \
  --capabilities CAPABILITY_IAM
```

### 2. Deploy da Aplicação
```bash
# Build e deploy do Lambda
sam build
sam deploy --guided

# Upload do frontend para S3
aws s3 sync public/ s3://retirement-calculator-frontend
```

### 3. Configuração do CloudFront
```bash
aws cloudfront create-distribution \
  --distribution-config file://cloudfront-config.json
```

## 📈 Monitoramento

### Métricas Principais
- **Latência**: < 200ms (P95)
- **Disponibilidade**: > 99.9%
- **Taxa de Erro**: < 0.1%
- **Throughput**: 1000 req/min

### Alertas CloudWatch
- Lambda errors > 1%
- DynamoDB throttling
- API Gateway 4xx/5xx errors
- CloudFront cache hit ratio < 80%

## 🔒 Segurança

### Controles Implementados
- **HTTPS**: Criptografia em trânsito
- **WAF**: Proteção contra OWASP Top 10
- **IAM**: Princípio do menor privilégio
- **VPC**: Isolamento de rede
- **Secrets**: Rotação automática

### Compliance
- **SOC 2**: Controles de segurança
- **ISO 27001**: Gestão de segurança
- **GDPR**: Proteção de dados pessoais

## 📞 Suporte

Para dúvidas sobre a arquitetura AWS ou implementação:
- 📧 Email: suporte@retirement-calculator.com
- 📱 Slack: #retirement-calculator
- 📖 Wiki: [Documentação Técnica](./docs/)

---

*Calculadora desenvolvida seguindo as melhores práticas do AWS Well-Architected Framework*