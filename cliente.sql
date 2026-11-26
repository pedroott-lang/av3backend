
CREATE DATABASE IF NOT EXISTS `PedrowlrdMotos`
    CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE `PedrowlrdMotos`;

SET FOREIGN_KEY_CHECKS = 0;
DROP TABLE IF EXISTS produtocompra;
DROP TABLE IF EXISTS compra;
DROP TABLE IF EXISTS endereco;
DROP TABLE IF EXISTS produto;
DROP TABLE IF EXISTS cliente;
SET FOREIGN_KEY_CHECKS = 1;

CREATE TABLE cliente (
    id INT NOT NULL AUTO_INCREMENT,
    nome VARCHAR(50) NOT NULL,
    cpf CHAR(14) NOT NULL,
    celular CHAR(14) NOT NULL,
    email VARCHAR(50) NOT NULL,
    senha VARCHAR(512) NOT NULL,
    PRIMARY KEY (id),
    UNIQUE KEY cpf (cpf),
    UNIQUE KEY email (email)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE endereco (
    id INT NOT NULL AUTO_INCREMENT,
    idCliente INT NOT NULL,
    numero INT NOT NULL,
    rua VARCHAR(100) NOT NULL,
    bairro VARCHAR(50) NOT NULL,
    cidade VARCHAR(50) NOT NULL,
    estado VARCHAR(50) NOT NULL,
    PRIMARY KEY (id),
    FOREIGN KEY (idCliente) REFERENCES cliente(id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE produto (
    id INT NOT NULL AUTO_INCREMENT,
    nome VARCHAR(100) NOT NULL,
    descricao VARCHAR(255) NOT NULL,
    categoria VARCHAR(50) NOT NULL,
    preco DECIMAL(10,2) NOT NULL,
    caminho_img VARCHAR(255) DEFAULT NULL,
    quantidade INT NOT NULL DEFAULT 0,
    PRIMARY KEY (id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE compra (
    id INT NOT NULL AUTO_INCREMENT,
    idCliente INT NOT NULL,
    idEndereco INT NOT NULL,
    data DATE NOT NULL,
    forma_pagamento VARCHAR(50) NOT NULL,
    valor_total DECIMAL(10,2) NOT NULL,
    PRIMARY KEY (id),
    FOREIGN KEY (idCliente) REFERENCES cliente(id),
    FOREIGN KEY (idEndereco) REFERENCES endereco(id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE produtocompra (
    idproduto INT NOT NULL,
    idcompra INT NOT NULL,
    quantidade INT NOT NULL,
    valor_unitario DECIMAL(10,2) NOT NULL,
    PRIMARY KEY (idproduto, idcompra),
    FOREIGN KEY (idproduto) REFERENCES produto(id),
    FOREIGN KEY (idcompra) REFERENCES compra(id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

INSERT INTO cliente (nome, cpf, celular, email, senha) VALUES
('Pedrowlrd', '111.222.333-44', '(41)98888-1111', 'pedrowlrd@email.com', '$2b$10$lI7cs2.7DIApcSYaoqlBzuu8E740XUlttpjeUIpSpOCOb/z/PT0WS'),
('Pedro Nathan', '222.333.444-55', '(42)97777-2222', 'pedro.nathan@email.com', '$2b$10$U571HzaNapE/6l18o3OTM.gq8.aiS/nJN/tnvFktXYjZStKgjk7P.'),
('Antonio Wesley', '333.444.555-66', '(43)96666-3333', 'antonio.wesley@email.com', '$2b$10$IXTz4Y3vvbWhA/H.qo1yhOjNayrau5W0A7/j2jN.ccQjvOXOOlz3e'),
('Kayke Ramos', '444.555.666-77', '(44)95555-4444', 'kayke.ramos@email.com', '$2b$10$vQg9gRNFAt0eZ7AkIgptyevQV4odMY9Ui8.qxxvsfiqZ5fmGoIV3q'),
('Ana Livia', '555.666.777-88', '(45)94444-5555', 'ana.livia@email.com', '$2b$10$b3/Cro/3l4EP3BgrfaK/4.2nYmvThO.iYgvEANGgwe9nblrtrJ9j.'),
('Ianzeen Isadora', '11.322.322-44', '(43)98888-1111', 'ianzeen.isadora@email.com', '$2b$10$3LjIhInl6Y4emo8Jk3AJVOZ/5A4A.fq6DJiI8SR3Uhl5e6J3DQLny');

INSERT INTO endereco (idCliente, numero, rua, bairro, cidade, estado) VALUES
(1, 123, 'Rua das Motos', 'Centro', 'Curitiba', 'PR');

INSERT INTO produto (nome, descricao, categoria, preco, caminho_img, quantidade) VALUES
('Honda CG 160 Titan', 'Moto urbana 160cc, econômica e ágil para o dia a dia.', 'Honda', 11490, 'http://localhost:3000/img/moto-honda-cg160.svg', 12),
('Honda CG 160 Fan', 'Versátil e resistente, ideal para deslocamentos e entregas.', 'Honda', 10990, 'http://localhost:3000/img/moto-honda-cg160.svg', 9),
('Honda CB 500F', 'Naked 500cc com motor compacto e direção leve.', 'Honda', 36900, 'http://localhost:3000/img/moto-honda-cb500.svg', 6),
('Honda CB 500X', 'Adventure 500cc pronta para a cidade e a estrada.', 'Honda', 39900, 'http://localhost:3000/img/moto-honda-cb500.svg', 5),
('Kawasaki Ninja 400', 'Esportiva 400cc com carenagem aerodinâmica.', 'Kawasaki', 32900, 'http://localhost:3000/img/moto-kawasaki-ninja.svg', 7),
('Kawasaki Ninja ZX-6R', 'Esportiva 636cc para quem busca alta performance.', 'Kawasaki', 68900, 'http://localhost:3000/img/moto-kawasaki-ninja.svg', 3),
('Kawasaki Z400', 'Naked ágil de 399cc com visual agressivo.', 'Kawasaki', 29900, 'http://localhost:3000/img/moto-kawasaki-z900.svg', 6),
('Kawasaki Z900', 'Naked 900cc de quatro cilindros com muito torque.', 'Kawasaki', 59900, 'http://localhost:3000/img/moto-kawasaki-z900.svg', 4),
('Yamaha MT-03', 'Naked 321cc com visual agressivo e motor responsivo.', 'Yamaha', 27900, 'http://localhost:3000/img/moto-yamaha-mt03.svg', 8),
('Yamaha MT-07', 'Naked 689cc leve, divertida e cheia de caráter.', 'Yamaha', 49900, 'http://localhost:3000/img/moto-yamaha-mt03.svg', 4),
('Yamaha YZF-R3', 'Esportiva 321cc com carenagem aerodinâmica.', 'Yamaha', 28900, 'http://localhost:3000/img/moto-yamaha-r3.svg', 7),
('Yamaha YZF-R6', 'Esportiva 600cc para pista e estrada.', 'Yamaha', 62900, 'http://localhost:3000/img/moto-yamaha-r3.svg', 3);
