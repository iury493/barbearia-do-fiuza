# ✂️ Barbearia do Fiuza — Sistema Completo

Sistema de agendamento online com backoffice administrativo, integração WhatsApp e Mercado Pago.

---

## 🛠️ Tecnologias

| Camada | Stack |
|--------|-------|
| Backend | Java 17, Spring Boot 3, MySQL, Flyway, JWT, Spring Scheduler |
| Frontend | React 18, Vite, Zustand, Axios, React Router 6 |
| Integrações | WhatsApp Cloud API, Mercado Pago Subscriptions |

---

## 🚀 Como Rodar

### Pré-requisitos
- Java 17+
- Node.js 18+
- MySQL 8+
- Maven 3.8+

### 1. Banco de Dados

```sql
CREATE DATABASE barbearia_fiuza 
  CHARACTER SET utf8mb4 
  COLLATE utf8mb4_unicode_ci;
```

### 2. Backend

```bash
cd backend

# As configurações podem ser passadas por variáveis de ambiente:
export DB_USERNAME=root
export DB_PASSWORD=suasenha
export JWT_SECRET=sua_chave_jwt_super_secreta_aqui
export WHATSAPP_PHONE_ID=seu_phone_id         # opcional
export WHATSAPP_TOKEN=seu_token_whatsapp       # opcional
export MERCADOPAGO_ACCESS_TOKEN=seu_token_mp   # opcional

mvn clean install -DskipTests
mvn spring-boot:run
```

O backend sobe em **http://localhost:8080**

As migrations do Flyway criam as tabelas e dados iniciais automaticamente.

**Credenciais padrão:**
- Email: `admin@barbeariadofiuza.com`
- Senha: `admin123`

### 3. Frontend

```bash
cd frontend
npm install
npm run dev
```

O frontend sobe em **http://localhost:3000**

---

## 🗂️ Rotas

### Frontend
| Rota | Descrição |
|------|-----------|
| `/` | Agendamento público (5 etapas) |
| `/planos` | Página de planos e assinaturas |
| `/confirmacao` | Tela de sucesso |
| `/admin/login` | Login backoffice |
| `/admin` | Dashboard |
| `/admin/servicos` | CRUD de serviços |
| `/admin/agenda` | Agenda do dia |
| `/admin/horarios` | Config de horários |
| `/admin/planos` | CRUD de planos |
| `/admin/assinantes` | Lista de assinantes |
| `/admin/config` | Config de notificações |

### API Backend
| Método | Endpoint | Auth | Descrição |
|--------|----------|------|-----------|
| POST | /auth/login | ❌ | Login admin |
| GET | /servicos | ❌ | Listar serviços |
| POST | /servicos | ✅ | Criar serviço |
| PUT | /servicos/{id} | ✅ | Atualizar serviço |
| DELETE | /servicos/{id} | ✅ | Desativar serviço |
| GET | /agenda/dias-disponiveis | ❌ | Dias disponíveis |
| GET | /agenda/horarios-disponiveis | ❌ | Horários disponíveis |
| POST | /agendamentos | ❌ | Criar agendamento |
| GET | /agendamentos | ✅ | Listar agendamentos |
| PUT | /agendamentos/{id}/cancelar | ✅ | Cancelar |
| PUT | /agendamentos/{id}/reagendar | ✅ | Reagendar |
| GET | /planos | ❌ | Listar planos ativos |
| POST | /planos | ✅ | Criar plano |
| POST | /assinaturas | ❌ | Criar assinatura MP |
| POST | /assinaturas/webhook | ❌ | Webhook MP |
| GET | /assinaturas | ✅ | Listar assinantes |
| GET | /config/horarios | ✅ | Config horários |
| POST | /config/horarios | ✅ | Salvar horário |
| DELETE | /config/horarios/{id} | ✅ | Remover horário |
| GET | /config/notificacao | ✅ | Config notificação |
| PUT | /config/notificacao | ✅ | Salvar notificação |

---

## 📱 Configurar WhatsApp Cloud API

1. Acesse [developers.facebook.com](https://developers.facebook.com)
2. Crie um app do tipo **Business**
3. Adicione o produto **WhatsApp**
4. Obtenha o **Phone Number ID** e um **Access Token permanente**
5. Configure as variáveis:

```bash
export WHATSAPP_PHONE_ID=123456789
export WHATSAPP_TOKEN=EAAxxxxx...
```

6. No backoffice, acesse **Configurações** para personalizar a mensagem de lembrete.

**Variáveis disponíveis na mensagem:**
- `{nome}` — nome do cliente
- `{hora}` — horário do agendamento
- `{servico}` — nome do serviço

---

## 💳 Configurar Mercado Pago

1. Acesse [mercadopago.com.br/developers](https://www.mercadopago.com.br/developers)
2. Crie uma aplicação
3. Obtenha o **Access Token** (produção ou sandbox)
4. Configure a variável:

```bash
export MERCADOPAGO_ACCESS_TOKEN=APP_USR-xxxxx...
```

5. Configure o webhook no painel do Mercado Pago:
   - URL: `https://seudominio.com/assinaturas/webhook`
   - Evento: `subscription_preapproval`

---

## 📦 Build para Produção

```bash
# Backend
cd backend
mvn clean package -DskipTests
java -jar target/barbearia-do-fiuza-1.0.0.jar

# Frontend
cd frontend
npm run build
# Arquivos estáticos em: frontend/dist/
```

---

## 🎨 Tema Visual

| Variável | Valor | Uso |
|----------|-------|-----|
| `--bg-primary` | `#111111` | Fundo principal |
| `--bg-secondary` | `#1A1A1A` | Fundo sidebar/cards |
| `--bg-card` | `#222222` | Cards e modais |
| `--gold` | `#C9A86A` | Cor destaque dourada |
| `--gold-hover` | `#E0BE88` | Hover nos botões |

---

## 🔒 Segurança

- Autenticação via **JWT** (expiração: 24h)
- Rotas públicas: agendamento, listagem de serviços e planos
- Todas as rotas `/admin/*` requerem token válido
- Senhas armazenadas com **BCrypt**

---

## 📂 Estrutura de Pastas

```
barbearia-do-fiuza/
├── backend/
│   ├── pom.xml
│   └── src/main/
│       ├── java/com/barbeariadofiuza/
│       │   ├── Application.java
│       │   ├── controllers/
│       │   ├── services/
│       │   ├── repositories/
│       │   ├── entities/
│       │   ├── dtos/
│       │   ├── security/
│       │   ├── integrations/
│       │   └── config/
│       └── resources/
│           ├── application.properties
│           └── db/migration/
│               ├── V1__create_tables.sql
│               └── V2__seed_data.sql
└── frontend/
    ├── package.json
    ├── vite.config.js
    └── src/
        ├── App.jsx
        ├── main.jsx
        ├── layouts/AdminLayout.jsx
        ├── components/StepIndicator.jsx
        ├── store/
        ├── services/
        ├── styles/
        └── pages/
            ├── AgendamentoPage.jsx
            ├── PlanosPage.jsx
            ├── ConfirmacaoPage.jsx
            ├── steps/
            │   ├── StepServico.jsx
            │   ├── StepData.jsx
            │   ├── StepHorario.jsx
            │   ├── StepDados.jsx
            │   └── StepConfirmar.jsx
            └── admin/
                ├── LoginPage.jsx
                ├── DashboardPage.jsx
                ├── ServicosPage.jsx
                ├── AgendaAdminPage.jsx
                ├── HorariosPage.jsx
                ├── PlanosAdminPage.jsx
                ├── AssinantesPage.jsx
                └── ConfigPage.jsx
```
