// services/discount/index.js

const grpc = require('@grpc/grpc-js');
const protoLoader = require('@grpc/proto-loader');
const path = require('path'); // Módulo necessário para construir caminhos corretamente

const options = {
    keepCase: true,
    longs: String,
    enums: String,
    defaults: true,
    oneofs: true
};

// 1. Definição do Microsserviço de Desconto
// CORREÇÃO PARA DOCKER: Usa path.join para resolver o caminho relativo ao __dirname (/usr/src/app no container)
const DISCOUNT_PROTO_PATH = path.join(__dirname, 'proto', 'discount.proto');
const discount_packageDefinition = protoLoader.loadSync(DISCOUNT_PROTO_PATH, options);
const DiscountService = grpc.loadPackageDefinition(discount_packageDefinition).discount.DiscountService;

// 2. Implementação do Serviço
function getDiscount(call, callback) {
    const productId = call.request.id;

    // Simulação: 10% de desconto para todos os produtos
    let discount = {
        percentage: 0.1
    };

    console.log(`[DISCOUNT] Desconto de ${discount.percentage * 100}% aplicado ao Produto ${productId}`);

    callback(null, discount);
}

// 3. Inicialização
function main() {
    const server = new grpc.Server();
    server.addService(DiscountService.service, { GetDiscount: getDiscount });
    server.bindAsync('0.0.0.0:3004', grpc.ServerCredentials.createInsecure(), () => {
        server.start();
        console.log('Discount Service running at 0.0.0.0:3004');
    });
}

main();