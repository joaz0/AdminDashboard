import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcrypt';

const prisma = new PrismaClient();

async function main() {
    console.log('🌱 Iniciando seed do banco de dados...');

    // Limpa dados existentes (apenas em desenvolvimento)
    if (process.env.NODE_ENV !== 'production') {
        console.log('🧹 Limpando dados existentes...');
        await prisma.product.deleteMany();
        await prisma.user.deleteMany();
    }

    // Hash da senha padrão
    const defaultPassword = await bcrypt.hash('123456', 10);

    // ============================================
    // USUÁRIOS
    // ============================================
    const users = await Promise.all([
        // Admin Master
        prisma.user.upsert({
            where: { email: 'admin@empresa.com' },
            update: {},
            create: {
                name: 'Admin Master',
                email: 'admin@empresa.com',
                password: defaultPassword,
                role: 'admin',
                active: true,
            },
        }),
        // Manager
        prisma.user.upsert({
            where: { email: 'gerente@empresa.com' },
            update: {},
            create: {
                name: 'João Gerente',
                email: 'gerente@empresa.com',
                password: defaultPassword,
                role: 'manager',
                active: true,
            },
        }),
        // Usuário comum
        prisma.user.upsert({
            where: { email: 'usuario@empresa.com' },
            update: {},
            create: {
                name: 'Maria Usuária',
                email: 'usuario@empresa.com',
                password: defaultPassword,
                role: 'user',
                active: true,
            },
        }),
        // Usuário inativo (para testes)
        prisma.user.upsert({
            where: { email: 'inativo@empresa.com' },
            update: {},
            create: {
                name: 'Usuário Inativo',
                email: 'inativo@empresa.com',
                password: defaultPassword,
                role: 'user',
                active: false,
            },
        }),
    ]);

    console.log('✅ Usuários criados:');
    users.forEach((u) => console.log(`   - ${u.name} (${u.email}) [${u.role}] ${u.active ? '✓' : '✗'}`));

    // ============================================
    // PRODUTOS
    // ============================================
    const products = await Promise.all([
        prisma.product.upsert({
            where: { id: 1 },
            update: {},
            create: {
                name: 'Notebook Dell XPS 15',
                description: 'Notebook de alta performance para desenvolvedores. Intel i7, 32GB RAM, 1TB SSD, RTX 4060.',
                price: 8999.90,
                category: 'electronics',
                stock: 15,
                active: true,
            },
        }),
        prisma.product.upsert({
            where: { id: 2 },
            update: {},
            create: {
                name: 'Mouse Logitech MX Master 3S',
                description: 'Mouse ergonômico sem fio com rolagem MagSpeed, sensor 8000 DPI, 70 dias de bateria.',
                price: 499.90,
                category: 'electronics',
                stock: 50,
                active: true,
            },
        }),
        prisma.product.upsert({
            where: { id: 3 },
            update: {},
            create: {
                name: 'Teclado Keychron K2 Pro',
                description: 'Teclado mecânico wireless 75%, hot-swappable, switches Gateron Pro, RGB.',
                price: 649.90,
                category: 'electronics',
                stock: 30,
                active: true,
            },
        }),
        prisma.product.upsert({
            where: { id: 4 },
            update: {},
            create: {
                name: 'Monitor LG UltraFine 27" 4K',
                description: 'Monitor 27" 4K UHD, IPS, 95% DCI-P3, USB-C com 96W Power Delivery.',
                price: 2899.90,
                category: 'electronics',
                stock: 10,
                active: true,
            },
        }),
        prisma.product.upsert({
            where: { id: 5 },
            update: {},
            create: {
                name: 'Cadeira Herman Miller Aeron',
                description: 'Cadeira ergonômica premium, malha Pellicle, suporte lombar ajustável, 12 anos garantia.',
                price: 12999.90,
                category: 'furniture',
                stock: 5,
                active: true,
            },
        }),
        prisma.product.upsert({
            where: { id: 6 },
            update: {},
            create: {
                name: 'Mesa Standing Desk Flexispot E7',
                description: 'Mesa regulável eletricamente, 125kg capacidade, memória de altura, tampo bambu 140x70cm.',
                price: 2199.90,
                category: 'furniture',
                stock: 20,
                active: true,
            },
        }),
        prisma.product.upsert({
            where: { id: 7 },
            update: {},
            create: {
                name: 'Headset Sony WH-1000XM5',
                description: 'Fone com cancelamento de ruído líder de mercado, 30h bateria, LDAC, multiponto.',
                price: 1899.90,
                category: 'electronics',
                stock: 25,
                active: true,
            },
        }),
        prisma.product.upsert({
            where: { id: 8 },
            update: {},
            create: {
                name: 'Webcam Logitech Brio 4K',
                description: 'Webcam 4K@30fps / 1080p@60fps, HDR, autofoco, privacidade, Windows Hello.',
                price: 1199.90,
                category: 'electronics',
                stock: 40,
                active: true,
            },
        }),
        // Produto inativo
        prisma.product.upsert({
            where: { id: 9 },
            update: {},
            create: {
                name: 'Produto Descontinuado',
                description: 'Este produto não está mais disponível para venda.',
                price: 99.90,
                category: 'other',
                stock: 0,
                active: false,
            },
        }),
        // Produto com estoque baixo
        prisma.product.upsert({
            where: { id: 10 },
            update: {},
            create: {
                name: 'Cabo USB-C 100W 2m',
                description: 'Cabo USB-C para USB-C, 100W Power Delivery, 2 metros, nylon trançado.',
                price: 79.90,
                category: 'electronics',
                stock: 3,
                active: true,
            },
        }),
    ]);

    console.log('✅ Produtos criados:');
    products.forEach((p) => console.log(`   - ${p.name} | R$ ${p.price.toFixed(2)} | ${p.category} | Estoque: ${p.stock} ${p.active ? '✓' : '✗'}`));

    console.log('🎉 Seed concluído com sucesso!');
}

main()
    .catch((e) => {
        console.error('❌ Erro no seed:', e);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });