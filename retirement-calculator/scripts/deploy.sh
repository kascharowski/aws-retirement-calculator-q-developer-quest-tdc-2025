#!/bin/bash

STACK_NAME="retirement-calculator"
REGION="us-east-1"

echo "🚀 Iniciando deploy da Calculadora de Aposentadoria..."

# Criar stack CloudFormation
echo "📦 Criando infraestrutura..."
aws cloudformation create-stack \
  --stack-name $STACK_NAME \
  --template-body file://infrastructure/cloudformation.yaml \
  --region $REGION

# Aguardar criação da stack
echo "⏳ Aguardando criação da infraestrutura..."
aws cloudformation wait stack-create-complete \
  --stack-name $STACK_NAME \
  --region $REGION

# Obter nome do bucket
BUCKET_NAME=$(aws cloudformation describe-stacks \
  --stack-name $STACK_NAME \
  --region $REGION \
  --query 'Stacks[0].Outputs[?OutputKey==`BucketName`].OutputValue' \
  --output text)

echo "📁 Bucket criado: $BUCKET_NAME"

# Upload dos arquivos
echo "📤 Fazendo upload dos arquivos..."
aws s3 sync public/ s3://$BUCKET_NAME/ --delete

# Obter URL do site
WEBSITE_URL=$(aws cloudformation describe-stacks \
  --stack-name $STACK_NAME \
  --region $REGION \
  --query 'Stacks[0].Outputs[?OutputKey==`WebsiteURL`].OutputValue' \
  --output text)

echo "✅ Deploy concluído!"
echo "🌐 Site disponível em: $WEBSITE_URL"