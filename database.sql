-- Criar o banco de dados
CREATE DATABASE tecnicoteste;
GO

USE tecnicoteste;
GO

-- Criar a tabela de pessoas
CREATE TABLE Pessoa (
  id INT IDENTITY(1,1) PRIMARY KEY,
  apelido VARCHAR(32) NOT NULL UNIQUE,
  nome VARCHAR(100) NOT NULL,
  nascimento VARCHAR(10) NOT NULL,
  stack VARCHAR(500) NULL
);
GO
