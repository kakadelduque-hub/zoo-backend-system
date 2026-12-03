USE zoologico;

INSERT INTO categorias (nome) VALUES ('Mamíferos'), ('Aves'), ('Répteis');

INSERT INTO animais (nome, especie, categoria_id, habitat, dieta, descricao, imagem) VALUES
('Leão', 'Panthera leo', 1, 'Savana africana', 'Carnívoro',
 'O rei da savana vive em grupos chamados alcateias.', 'leao.jpg'),
('Elefante', 'Loxodonta africana', 1, 'Savana e florestas', 'Herbívoro',
 'O maior animal terrestre, com memória excelente.', 'elefante.jpg'),
('Flamingo', 'Phoenicopterus roseus', 2, 'Lagos e lagoas', 'Onívoro',
 'Sua cor rosada vem dos pigmentos da alimentação.', 'flamingo.jpg'),
('Jacaré', 'Caiman crocodilus', 3, 'Rios e pântanos', 'Carnívoro',
 'Réptil semiaquático que vive em rios e alagados.', 'jacare.jpg');
-- Locais de exemplo (edite ou apague pelo painel administrativo)
INSERT INTO locais (nome, tipo, descricao, localizacao, horario, imagem, mapa_x, mapa_y) VALUES
('Entrada principal', 'entrada', 'Bilheteria, guarda-volumes e ponto de partida do passeio.', 'Portão sul, de frente para a trilha principal', '9h às 17h', NULL, 50.00, 90.00),
('Lanchonete Savana', 'lanchonete', 'Lanches, sucos e sorvetes para recarregar as energias durante o passeio.', 'Ao lado da loja de lembranças', '9h às 17h', NULL, 70.00, 68.30),
('Loja de Lembranças', 'loja', 'Pelúcias, camisetas e livros sobre os animais do zoológico.', 'Saída da trilha principal, lado direito', '9h às 17h', NULL, 88.00, 68.30),
('Banheiros Centrais', 'banheiro', 'Banheiros acessíveis, com fraldário.', 'Atrás da lanchonete', '9h às 17h', NULL, 70.00, 87.50),
('Bebedouro da Entrada', 'bebedouro', 'Bebedouro com água filtrada e torneira para encher garrafas.', 'Logo após a entrada, à esquerda', NULL, NULL, 43.00, 85.00),
('Bebedouro do Lago', 'bebedouro', 'Bebedouro com água filtrada perto do lago.', 'Ao lado do lago, em direção ao aviário', NULL, NULL, 61.00, 28.00);
