// Cria (se necessário) o banco, as tabelas e os dados iniciais.
// Executada automaticamente por: npm start
require("dotenv").config()
const bcrypt = require("bcrypt")
const mysql = require("mysql2/promise")
// Configuração do banco (antes ficava em db.js e era importada via require).
const config = {
    host: process.env.DB_HOST || "127.0.0.1",
    port: Number(process.env.DB_PORT) || 3306,
    user: process.env.DB_USER || "root",
    password: process.env.DB_PASSWORD || "escola",
    database: process.env.DB_DATABASE || "PedrowlrdMotos",
    multipleStatements: true,
    waitForConnections: true,
    connectionLimit: 10
}
const pool = mysql.createPool(config)

// API, site e imagens sempre na porta 3000.
const BASE_IMG = "http://localhost:3000/img/"

const ESTRUTURA_CLIENTE = `
CREATE TABLE IF NOT EXISTS cliente (
    id INT NOT NULL AUTO_INCREMENT,
    nome VARCHAR(50) NOT NULL,
    cpf CHAR(14) NOT NULL,
    celular CHAR(14) NOT NULL,
    email VARCHAR(50) NOT NULL,
    senha VARCHAR(512) NOT NULL,
    PRIMARY KEY (id),
    UNIQUE KEY cpf (cpf),
    UNIQUE KEY email (email)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;`

const ESTRUTURA_PRODUTO = `
CREATE TABLE IF NOT EXISTS produto (
    id INT NOT NULL AUTO_INCREMENT,
    nome VARCHAR(100) NOT NULL,
    descricao VARCHAR(255) NOT NULL,
    categoria VARCHAR(50) NOT NULL,
    preco DECIMAL(10,2) NOT NULL,
    caminho_img VARCHAR(255) DEFAULT NULL,
    quantidade INT NOT NULL DEFAULT 0,
    PRIMARY KEY (id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;`

const ESTRUTURA_ENDERECO = `
CREATE TABLE IF NOT EXISTS endereco (
    id INT NOT NULL AUTO_INCREMENT,
    idCliente INT NOT NULL,
    numero INT NOT NULL,
    rua VARCHAR(100) NOT NULL,
    bairro VARCHAR(50) NOT NULL,
    cidade VARCHAR(50) NOT NULL,
    estado VARCHAR(50) NOT NULL,
    PRIMARY KEY (id),
    FOREIGN KEY (idCliente) REFERENCES cliente(id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;`

const ESTRUTURA_COMPRA = `
CREATE TABLE IF NOT EXISTS compra (
    id INT NOT NULL AUTO_INCREMENT,
    idCliente INT NOT NULL,
    idEndereco INT NOT NULL,
    data DATE NOT NULL,
    forma_pagamento VARCHAR(50) NOT NULL,
    valor_total DECIMAL(10,2) NOT NULL,
    PRIMARY KEY (id),
    FOREIGN KEY (idCliente) REFERENCES cliente(id),
    FOREIGN KEY (idEndereco) REFERENCES endereco(id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;`

const ESTRUTURA_PRODUTOCOMPRA = `
CREATE TABLE IF NOT EXISTS produtocompra (
    idproduto INT NOT NULL,
    idcompra INT NOT NULL,
    quantidade INT NOT NULL,
    valor_unitario DECIMAL(10,2) NOT NULL,
    PRIMARY KEY (idproduto, idcompra),
    FOREIGN KEY (idproduto) REFERENCES produto(id),
    FOREIGN KEY (idcompra) REFERENCES compra(id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;`

const clientes = [
    { nome: "Pedrowlrd", cpf: "111.222.333-44", celular: "(41)98888-1111", email: "pedrowlrd@email.com", senha: "pedrowlrd123" },
    { nome: "Pedro Nathan", cpf: "222.333.444-55", celular: "(42)97777-2222", email: "pedro.nathan@email.com", senha: "nathanneris456" },
    { nome: "Antonio Wesley", cpf: "333.444.555-66", celular: "(43)96666-3333", email: "antonio.wesley@email.com", senha: "wesley123" },
    { nome: "Kayke Ramos", cpf: "444.555.666-77", celular: "(44)95555-4444", email: "kayke.ramos@email.com", senha: "ramos321" },
    { nome: "Ana Livia", cpf: "555.666.777-88", celular: "(45)94444-5555", email: "ana.livia@email.com", senha: "analivia987" },
    { nome: "Ianzeen Isadora", cpf: "11.322.322-44", celular: "(43)98888-1111", email: "ianzeen.isadora@email.com", senha: "ianzeen123" }
]

const produtos = [
    ["Honda CG 160 Titan", "Moto urbana 160cc, econômica e ágil para o dia a dia.", "Honda", 11490, "moto-honda-cg160.svg", 12],
    ["Honda CG 160 Fan", "Versátil e resistente, ideal para deslocamentos e entregas.", "Honda", 10990, "moto-honda-cg160.svg", 9],
    ["Honda CB 500F", "Naked 500cc com motor compacto e direção leve.", "Honda", 36900, "moto-honda-cb500.svg", 6],
    ["Honda CB 500X", "Adventure 500cc pronta para a cidade e a estrada.", "Honda", 39900, "moto-honda-cb500.svg", 5],
    ["Kawasaki Ninja 400", "Esportiva 400cc com carenagem aerodinâmica.", "Kawasaki", 32900, "moto-kawasaki-ninja.svg", 7],
    ["Kawasaki Ninja ZX-6R", "Esportiva 636cc para quem busca alta performance.", "Kawasaki", 68900, "moto-kawasaki-ninja.svg", 3],
    ["Kawasaki Z400", "Naked ágil de 399cc com visual agressivo.", "Kawasaki", 29900, "moto-kawasaki-z900.svg", 6],
    ["Kawasaki Z900", "Naked 900cc de quatro cilindros com muito torque.", "Kawasaki", 59900, "moto-kawasaki-z900.svg", 4],
    ["Yamaha MT-03", "Naked 321cc com visual agressivo e motor responsivo.", "Yamaha", 27900, "moto-yamaha-mt03.svg", 8],
    ["Yamaha MT-07", "Naked 689cc leve, divertida e cheia de caráter.", "Yamaha", 49900, "moto-yamaha-mt03.svg", 4],
    ["Yamaha YZF-R3", "Esportiva 321cc com carenagem aerodinâmica.", "Yamaha", 28900, "moto-yamaha-r3.svg", 7],
    ["Yamaha YZF-R6", "Esportiva 600cc para pista e estrada.", "Yamaha", 62900, "moto-yamaha-r3.svg", 3]
]

async function garantir_banco() {
    const { database, ...semBanco } = config
    const nomeSeguro = String(database).replace(/`/g, "")
    const conexao = await mysql.createConnection(semBanco)
    try {
        await conexao.query(
            `CREATE DATABASE IF NOT EXISTS \`${nomeSeguro}\` CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci`
        )
    } finally {
        await conexao.end()
    }
}

async function executar() {
    console.log("Preparando banco de dados...")
    await garantir_banco()

    const connection = await pool.getConnection()
    try {
        console.log("Criando estrutura das tabelas...")
        await connection.query("SET FOREIGN_KEY_CHECKS = 0")
        await connection.query("DROP TABLE IF EXISTS produtocompra")
        await connection.query("DROP TABLE IF EXISTS compra")
        await connection.query("DROP TABLE IF EXISTS endereco")
        await connection.query("DROP TABLE IF EXISTS produto")
        await connection.query("DROP TABLE IF EXISTS cliente")
        await connection.query(ESTRUTURA_CLIENTE)
        await connection.query(ESTRUTURA_PRODUTO)
        await connection.query(ESTRUTURA_ENDERECO)
        await connection.query(ESTRUTURA_COMPRA)
        await connection.query(ESTRUTURA_PRODUTOCOMPRA)
        await connection.query("SET FOREIGN_KEY_CHECKS = 1")

        await connection.beginTransaction()
        console.log("Inserindo dados...")

        let idPedrowlrd = null
        for (const cliente of clientes) {
            const senhaCript = await bcrypt.hash(cliente.senha, 10)
            const [resultado] = await connection.query(
                `INSERT INTO cliente (nome, cpf, celular, email, senha) VALUES (?, ?, ?, ?, ?)`,
                [cliente.nome, cliente.cpf, cliente.celular, cliente.email, senhaCript]
            )
            if (cliente.email === "pedrowlrd@email.com") {
                idPedrowlrd = resultado.insertId
            }
        }

        for (const produto of produtos) {
            await connection.query(
                `INSERT INTO produto (nome, descricao, categoria, preco, caminho_img, quantidade)
                 VALUES (?, ?, ?, ?, ?, ?)`,
                [produto[0], produto[1], produto[2], produto[3], BASE_IMG + produto[4], produto[5]]
            )
        }

        await connection.query(
            `INSERT INTO endereco (idCliente, numero, rua, bairro, cidade, estado)
             VALUES (?, ?, ?, ?, ?, ?)`,
            [idPedrowlrd, 123, "Rua das Motos", "Centro", "Curitiba", "PR"]
        )

        await connection.commit()
        console.log("Migration executada com sucesso!")
        console.log("Login de teste: pedrowlrd@email.com / pedrowlrd123")
    } catch (error) {
        try { await connection.rollback() } catch (rollbackError) { /* ignora */ }
        console.error("Erro na migration:", error)
        process.exitCode = 1
    } finally {
        connection.release()
        await pool.end()
    }
}

executar()
