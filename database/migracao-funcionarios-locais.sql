-- Rode UMA vez no banco que já existe (no cliente SQL do provedor ou: mysql -u USUARIO -p NOME_DO_BANCO < arquivo.sql)
-- Não use "USE zoologico" aqui: execute dentro do banco que o projeto já usa (DB_NAME do .env).

CREATE TABLE IF NOT EXISTS funcionarios (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nome VARCHAR(100) NOT NULL,
  cargo VARCHAR(80) NOT NULL,
  email VARCHAR(150) NULL,
  telefone VARCHAR(20) NULL,
  data_admissao DATE NOT NULL,
  criado_em TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS locais (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nome VARCHAR(100) NOT NULL,
  tipo ENUM('lanchonete','bebedouro','banheiro','loja','entrada','outro') NOT NULL,
  descricao TEXT NOT NULL,
  localizacao VARCHAR(150) NOT NULL,
  horario VARCHAR(60) NULL,
  imagem VARCHAR(255) NULL,
  mapa_x DECIMAL(5,2) NULL,
  mapa_y DECIMAL(5,2) NULL,
  criado_em TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);

-- Locais de exemplo (edite ou apague pelo painel administrativo)
INSERT INTO locais (nome, tipo, descricao, localizacao, horario, imagem, mapa_x, mapa_y) VALUES
('Entrada principal', 'entrada', 'Bilheteria, guarda-volumes e ponto de partida do passeio.', 'Portão sul, de frente para a trilha principal', '9h às 17h', NULL, 50.00, 90.00),
('Lanchonete Savana', 'lanchonete', 'Lanches, sucos e sorvetes para recarregar as energias durante o passeio.', 'Ao lado da loja de lembranças', '9h às 17h', NULL, 70.00, 68.30),
('Loja de Lembranças', 'loja', 'Pelúcias, camisetas e livros sobre os animais do zoológico.', 'Saída da trilha principal, lado direito', '9h às 17h', NULL, 88.00, 68.30),
('Banheiros Centrais', 'banheiro', 'Banheiros acessíveis, com fraldário.', 'Atrás da lanchonete', '9h às 17h', NULL, 70.00, 87.50),
('Bebedouro da Entrada', 'bebedouro', 'Bebedouro com água filtrada e torneira para encher garrafas.', 'Logo após a entrada, à esquerda', NULL, NULL, 43.00, 85.00),
('Bebedouro do Lago', 'bebedouro', 'Bebedouro com água filtrada perto do lago.', 'Ao lado do lago, em direção ao aviário', NULL, NULL, 61.00, 28.00);
