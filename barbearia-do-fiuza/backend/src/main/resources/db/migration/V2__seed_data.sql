-- Usuário admin padrão (senha: admin123)
-- Hash gerado com BCrypt para a senha "admin123"
INSERT INTO usuarios (nome, email, senha_hash, role)
VALUES ('Fiuza', 'admin@barbeariadofiuza.com',
        '$2a$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcfl7p92ldGxad68LJZdL17lhWy', 'ADMIN');

-- Serviços iniciais
INSERT INTO servicos (nome, descricao, preco, duracao_minutos) VALUES
('Corte Masculino',  'Corte moderno e estilizado com acabamento perfeito', 35.00, 30),
('Barba',            'Modelagem e acabamento de barba com toalha quente',  25.00, 20),
('Corte + Barba',    'Pacote completo: corte e barba com toda atenção',    55.00, 50),
('Nevou',            'Descoloração e estilização exclusiva',               80.00, 60),
('Sobrancelha',      'Design e acabamento de sobrancelha',                 15.00, 15);

-- Horários padrão (Segunda a Sábado)
-- dia_semana: 1=Dom, 2=Seg, 3=Ter, 4=Qua, 5=Qui, 6=Sex, 7=Sab
INSERT INTO horarios_config (dia_semana, hora_inicio, hora_fim, intervalo_inicio, intervalo_fim) VALUES
(2, '09:00:00', '19:00:00', '12:00:00', '13:00:00'),
(3, '09:00:00', '19:00:00', '12:00:00', '13:00:00'),
(4, '09:00:00', '19:00:00', '12:00:00', '13:00:00'),
(5, '09:00:00', '19:00:00', '12:00:00', '13:00:00'),
(6, '09:00:00', '19:00:00', '12:00:00', '13:00:00'),
(7, '09:00:00', '17:00:00', NULL,        NULL);

-- Config de notificação
INSERT INTO notificacoes_config (antecedencia_minutos, mensagem)
VALUES (60, 'Olá {nome}! 💈 Lembramos que você tem um agendamento na Barbearia do Fiuza hoje às {hora} para {servico}. Te esperamos! ✂️');

-- Planos
INSERT INTO planos (nome, descricao, preco_mensal) VALUES
('Plano Mensal',  'Corte ilimitado por mês com prioridade no agendamento e 10% de desconto em produtos', 99.00),
('Plano Premium', 'Corte + Barba ilimitados com atendimento VIP e acesso antecipado à agenda',           149.00);
