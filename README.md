# Roupremium E-commerce Frontend

Uma aplicação frontend para um e-commerce chamado roupremium, usando React, Typescript e Tailwind CSS

## Funcionalidades

### User Features
- **Navegação de Produtos**: Navegação pelos produtos por categoria com filtragem avançada
- **Pesquisa e Filtro**: Pesquise produtos por nome/descrição e filtre por tamanho, cor, material, estilo e mais
- **Detalhes do Produto**: Veja informações detalhadas do produto com imagem, descrição, preço e especificações
- **Carrinho de Compras**: Adicione itens ao carrinho com seleção de quantidade e cor
- **Checkout**: Conclua compras com métodos de pagamento de cartão de crédito ou PIX
- **Autenticação de Usuário**: Funcionalidade de registro e login

### Admin Features
- **Gerenciamento de Produtos**: Crie, atualize e exclua produtos
- **Painel de Administração**: Interface dedicada para gerenciar o catálogo de produtos
- **Gerenciamento de Categorias**: Organize produtos em múltiplas categorias

## 📁Estrutura do Projeto

```
src/
├── components/
│   ├── header.tsx              # Cabeçalho de navegação com contador do carrinho
│   ├── product-card.tsx        # Componente de card de produto reutilizável
│   └── ui/                     # Componentes de UI (botão, card, etc.)
│       ├── button.tsx
│       └── card.tsx
├── pages/
│   ├── home.tsx                # Página inicial com produtos em destaque
│   ├── shop.tsx                # Todos os produtos com filtro de categoria
│   ├── search.tsx              # Pesquisa avançada com filtros
│   ├── product-detail.tsx      # Detalhes individuais do produto
│   ├── cart.tsx                # Página do carrinho de compras
│   ├── checkout.tsx            # Página de checkout e pagamento
│   ├── login.tsx               # Página de login do usuário
│   ├── register.tsx            # Página de registro do usuário
│   └── admin-dashboard.tsx     # Gerenciamento de produtos pelo administrador
├── lib/
│   └── api.ts                  # Serviço de API para comunicação com o backend
├── App.tsx                     # App principal com roteamento
└── main.tsx                    # Ponto de entrada da aplicação
```

## 🛠️ Technologies Used

- **React 18**: Biblioteca de UI
- **TypeScript**: Desenvolvimento com tipagem segura
- **React Router**:Roteamento do lado do cliente
- **Tailwind CSS**: Framework CSS utility-first
- **Lucide React**: Biblioteca de ícones
- **Vite**: Ferramenta de build e servidor de desenvolvimento

## 📦 Instalação

```bash
# Clone o repositório
git clone 
cd roupremium-frontend

# Instale as dependências
npm install

# Inicie o servidor de desenvolvimento
npm run dev

```

A aplicação estará disponível em `http://localhost:5173`

## 🔌 API Integration

O frontend se conecta a uma API backend NestJS rodando em `http://localhost:3000`.

### Documentação dos Endpoints da API

#### Produtos

##### GET /products
Obtém todos os produtos com filtros opcionais

**Parâmetros de Query:**
- `search` (string, opcional): Termo de busca para nome/descrição
- `category` (string, opcional): Filtra por categoria
- `size` (string, opcional): Filtra por tamanho
- `color` (string, opcional): Filtra por cor
- `material` (string, opcional): Filtra por material
- `length` (string, opcional): Filtra por comprimento
- `sleeveLength` (string, opcional): Filtra por comprimento da manga
- `details` (string, opcional): Filtra por detalhes
- `style` (string, opcional): Filtra por estilo
- `onSale` (boolean, opcional): Filtra por status de promoção


**Exemplo de Requisição:**
```
GET http://localhost:3000/products?category=Womens%20Clothing&onSale=true
```

**Resposta (200 OK):**
```json
[
  {
    "id": 1,
    "name": "Floral Summer Dress",
    "price": 89.99,
    "salePrice": 69.99,
    "onSale": true,
    "description": "Beautiful floral print dress perfect for summer",
    "image": "/floral-summer-dress.png",
    "category": "Womens Clothing",
    "size": ["XS", "S", "M", "L", "XL"],
    "color": ["Pink", "Blue", "Yellow"],
    "material": "Cotton",
    "length": "Knee Length",
    "sleeveLength": "Short Sleeve",
    "details": ["Zipper", "Pocket"],
    "style": "Casual"
  },
  {
    "id": 2,
    "name": "Elegant Black Evening Gown",
    "price": 199.99,
    "description": "Sophisticated evening gown for special occasions",
    "image": "/black-evening-gown.jpg",
    "category": "Womens Clothing",
    "size": ["XS", "S", "M", "L", "XL"],
    "color": ["Black"],
    "material": "Silk",
    "length": "Long",
    "sleeveLength": "Sleeveless",
    "details": ["Zipper"],
    "style": "Elegant"
  }
]
```

##### GET /products/:id
Obtém um único produto por ID

**Exemplo de Requisição:**
```
GET http://localhost:3000/products/1
```

**Response (200 OK):**
```json
{
  "id": 1,
  "name": "Floral Summer Dress",
  "price": 89.99,
  "salePrice": 69.99,
  "onSale": true,
  "description": "Beautiful floral print dress perfect for summer",
  "image": "/floral-summer-dress.png",
  "category": "Womens Clothing",
  "size": ["XS", "S", "M", "L", "XL"],
  "color": ["Pink", "Blue", "Yellow"],
  "material": "Cotton",
  "length": "Knee Length",
  "sleeveLength": "Short Sleeve",
  "details": ["Zipper", "Pocket"],
  "style": "Casual"
}
```

**Resposta (404 Not Found):**
```json
{
  "statusCode": 404,
  "message": "Product with ID 999 not found",
  "error": "Not Found"
}
```

##### POST /products
Cria um novo produto (Somente Admin)

**Corpo da Requisição:**
```json
{
  "name": "New Product",
  "price": 99.99,
  "salePrice": 79.99,
  "onSale": true,
  "description": "Product description",
  "image": "/product-image.jpg",
  "category": "Womens Clothing",
  "size": ["S", "M", "L"],
  "color": ["Black", "White"],
  "material": "Cotton",
  "length": "Regular",
  "sleeveLength": "Short Sleeve",
  "details": ["Zipper"],
  "style": "Casual"
}
```

**Resposta (201 Created):**
```json
{
  "success": true,
  "product": {
    "id": 23,
    "name": "New Product",
    "price": 99.99,
    "salePrice": 79.99,
    "onSale": true,
    "description": "Product description",
    "image": "/product-image.jpg",
    "category": "Womens Clothing",
    "size": ["S", "M", "L"],
    "color": ["Black", "White"],
    "material": "Cotton",
    "length": "Regular",
    "sleeveLength": "Short Sleeve",
    "details": ["Zipper"],
    "style": "Casual"
  }
}
```

##### PATCH /products/:id
Atualiza um produto (Somente Admin)

**Corpo da Requisição (todos os campos são opcionais):**
```json
{
  "name": "Updated Name",
  "price": 109.99,
  "onSale": false
}
```

**Resposta (200 OK):**
```json
{
  "success": true,
  "product": {
    "id": 1,
    "name": "Updated Name",
    "price": 109.99,
    "onSale": false,
    "description": "Beautiful floral print dress perfect for summer",
    "image": "/floral-summer-dress.png",
    "category": "Womens Clothing",
    "size": ["XS", "S", "M", "L", "XL"],
    "color": ["Pink", "Blue", "Yellow"],
    "material": "Cotton",
    "length": "Knee Length",
    "sleeveLength": "Short Sleeve",
    "details": ["Zipper", "Pocket"],
    "style": "Casual"
  }
}
```

##### DELETE /products/:id
Exclui um produto (Somente Admin)

**Exemplo de Requisição:**
```
DELETE http://localhost:3000/products/1
```

**Resposta (200 OK):**
```json
{
  "success": true
}
```

#### Autenticação

##### POST /auth/register
Registra um novo usuário

**Corpo da Requisição:**
```json
{
  "email": "user@example.com",
  "password": "password123",
  "name": "John Doe"
}
```

**Resposta (201 Created) - Success:**
```json
{
  "success": true
}
```

**Resposta (201 Created) - Email Already Exists:**
```json
{
  "success": false,
  "message": "Email already registered"
}
```

##### POST /auth/login
Login do usuário

**Corpo da Requisição:**
```json
{
  "email": "user@example.com",
  "password": "password123"
}
```

**Resposta (200 OK) - Regular User:**
```json
{
  "success": true,
  "user": {
    "email": "user@example.com",
    "name": "John Doe",
    "isAdmin": false
  }
}
```

**Resposta (200 OK) - Admin User:**
```json
{
  "success": true,
  "user": {
    "email": "admin@roupremium.com",
    "name": "Admin",
    "isAdmin": true
  }
}
```

**Credenciais de Admin Padrão:**
- Email: `admin@roupremium.com`
- Password: `admin123`

**Resposta (200 OK) - Invalid Credentials:**
```json
{
  "success": false,
  "message": "Invalid email or password"
}
```

#### Pagamento

##### POST /payment/process
Processa um pagamento

**Corpo da Requisição (Cartão de Crédito):**
```json
{
  "method": "card",
  "cardNumber": "1234567890123456",
  "cardHolder": "John Doe",
  "expiryDate": "12/25",
  "cvv": "123",
  "amount": 299.99
}
```

**Corpo da Requisição (PIX):**
```json
{
  "method": "pix",
  "cpf": "000.000.000-00",
  "amount": 299.99
}
```

**Resposta (201 Created):**
```json
{
  "success": true,
  "message": "Payment processed successfully",
  "orderId": "ORD-1700000000000"
}
```

### Serviço de API (`lib/api.ts`)

Todas as chamadas de API são centralizadas no arquivo `api.ts`:

```typescript
// Obter produtos com filtros
await getProducts(searchTerm, filters);

// Obter produto único
await getProductById(productId);

// Registro de usuário
await registerUser(email, password, name);

// Login de usuário
await loginUser(email, password);

// Processar pagamento
await processPayment(paymentData);

// Admin: Adicionar produto
await addProduct(productData);

// Admin: Atualizar produto
await updateProduct(productId, productData);

// Admin: Excluir produto
await deleteProduct(productId);
```

## 🚦 Roteamento

```typescript
/                 # Página inicial
/shop             # Todos os produtos
/search           # Pesquisa com filtros
/product/:id      # Detalhes do produto
/cart             # Carrinho de compras
/checkout         # Processo de checkout
/login            # Login do usuário
/register         # Registro do usuário
/admin            # Painel de administração (protegido)
```

## 🎯 Componentes Chave

### Componente Header (Cabeçalho)
```typescript
interface HeaderProps {
  cartCount: number;
}
```
- Logo/nome da marca (Roupremium)
- Links de navegação (Início, Loja, Pesquisa)
- Ícone do carrinho com contador de itens
- Links de Login/Registro

### Componente ProductCard (Card de Produto)
```typescript
interface ProductCardProps {
  id: number;
  name: string;
  price: number;
  image: string;
  category: string;
  color?: string[];
  onAddToCart: (productId: number, color?: string, quantity?: number) => void;
}
```
- Imagem do produto com proporção (aspect ratio)
- Nome e categoria do produto
- Exibição de preço (com preço promocional)
- Botão Adicionar ao Carrinho
- Dropdown de seleção de cor (se houver cores disponíveis)
- Manipulador de clique para navegar para o detalhe do produto


### Rodando a Aplicação

1. **Inicie a API Backend:**
```bash
cd roupremium-api
npm run start:dev
```

2. **Inicie o Frontend:**
```bash
cd roupremium-frontend
npm run dev
```

3. **Acesse a Aplicação:**
   - Frontend: `http://localhost:5173`
   - Backend: `http://localhost:3000`

