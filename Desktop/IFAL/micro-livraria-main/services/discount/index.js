// services/discount/index.js (Com a correção do caminho)

const grpc = require('@grpc/grpc-js');
const protoLoader = require('@grpc/proto-loader');
const path = require('path');

// CORREÇÃO: Usar o caminho absoluto que o Dockerfile garantiu existir.
// O arquivo está em /usr/proto/discount.proto
const PROTO_PATH = '/usr/proto/discount.proto'; 

const options = {
    keepCase: true,
    longs: String,
    enums: String,
    defaults: true,
    oneofs: true
};

const packageDefinition = protoLoader.loadSync(PROTO_PATH, options);
const discount_proto = grpc.loadPackageDefinition(packageDefinition).discount;

// Lógica de Desconto: 10% de desconto para o Produto 2.
const getDiscount = (payload, callback) => {
    let discount = 0.0;
    const productId = payload.request.id;

    if (productId === 2) {
        discount = 0.10; // 10%
        console.log(`[DISCOUNT] Desconto de ${discount*100}% aplicado ao Produto ${productId}`);
    } else {
        console.log(`[DISCOUNT] Sem desconto para o Produto ${productId}`);
    }

    callback(null, { percentage: discount });
};

function main() {
    const server = new grpc.Server();
    server.addService(discount_proto.DiscountService.service, {
        GetDiscount: getDiscount
    });
    server.bindAsync('0.0.0.0:3004', grpc.ServerCredentials.createInsecure(), () => {
        server.start();
        console.log('Discount Service running at 0.0.0.0:3004');
    });
}

main();