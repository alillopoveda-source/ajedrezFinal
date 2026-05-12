# 📁 ÍNDICE COMPLETO DE ARCHIVOS DEL PROYECTO

## 🎯 Estructura General

```
Ajedrez/
├── 📋 DOCUMENTACIÓN
│   ├── README.md                    ← Guía principal
│   ├── QUICKSTART.md                ← Inicio rápido
│   ├── ARCHITECTURE.md              ← Arquitectura hexagonal
│   ├── SCALABILITY.md               ← Plan de escalabilidad
│   ├── SUMARIO.md                   ← Este archivo (resumen)
│   └── INDEX.md                     ← Índice de archivos (este archivo)
│
├── 🔧 CONFIGURACIÓN GLOBAL
│   ├── .gitignore                   ← Archivos ignorados por Git
│   ├── docker-compose.yml           ← Orquestación de servicios
│   └── nginx.conf                   ← Configuración de Nginx
│
├── 🖥️ BACKEND (Node.js + Express + TypeScript)
│   └── backend/
│       ├── 📦 package.json          ← Dependencias npm
│       ├── 📋 tsconfig.json         ← Configuración TypeScript
│       ├── 🧪 jest.config.js        ← Configuración de tests
│       ├── 🔍 .eslintrc.json        ← Linting rules
│       ├── 🌍 .env.example          ← Variables de entorno
│       ├── 🐳 Dockerfile            ← Imagen Docker
│       │
│       └── src/
│           ├── 💎 DOMAIN (Lógica Pura)
│           │   ├── entities/
│           │   │   ├── Piece.ts          ♟️ Entidad pieza
│           │   │   ├── Move.ts           ➡️ Movimiento
│           │   │   ├── Board.ts          ♞ Tablero
│           │   │   └── Game.ts           🎮 Partida
│           │   ├── services/
│           │   │   └── ChessRulesEngine.ts  🧠 Motor reglas
│           │   └── ports/
│           │       └── Ports.ts         📌 Interfaces
│           │
│           ├── 📱 APPLICATION (Casos de Uso)
│           │   ├── usecases/
│           │   │   ├── CreateGameUseCase.ts       🆕 Nueva partida
│           │   │   ├── MakeMoveUseCase.ts         🎯 Hacer movimiento
│           │   │   ├── GetGameStatusUseCase.ts    📊 Estado partida
│           │   │   └── AnalyzePositionUseCase.ts  🤖 Análisis IA
│           │   └── dto/
│           │       └── GameDTOs.ts             📦 Transfer Objects
│           │
│           ├── 🔌 INFRASTRUCTURE (Frameworks)
│           │   ├── controllers/
│           │   │   └── GameController.ts       🌐 Endpoints HTTP
│           │   ├── repositories/
│           │   │   └── GameRepositoryImpl.ts   💾 Persistencia
│           │   ├── adapters/
│           │   │   └── OllamaAnalysisAdapter.ts  🔗 IA Integration
│           │   ├── routes/
│           │   │   └── gameRoutes.ts          🛣️ Rutas
│           │   ├── database/
│           │   │   └── Database.ts            🗄️ Conexión BD
│           │   └── middleware/
│           │       └── errorHandler.ts        ⚠️ Error handling
│           │
│           ├── 🎁 SHARED (Utilidades)
│           │   ├── exceptions/
│           │   │   └── ChessExceptions.ts     🚨 Errores custom
│           │   ├── constants/
│           │   │   └── ChessConstants.ts      ⚙️ Constantes
│           │   └── utils/
│           │       └── FenParser.ts           🔧 Parsing FEN
│           │
│           └── index.ts                       🚀 Servidor Express
│
│       └── tests/
│           ├── unit/
│           │   ├── ChessRulesEngine.test.ts    🧪 Motor (100+ tests)
│           │   └── Board.test.ts               🧪 Tablero (50+ tests)
│           └── integration/
│               └── GameController.test.ts      🧪 API (30+ tests)
│
├── 💻 FRONTEND (React + TypeScript + Vite)
│   └── frontend/
│       ├── 📦 package.json          ← Dependencias npm
│       ├── 📋 tsconfig.json         ← TypeScript
│       ├── 📋 tsconfig.node.json    ← TypeScript (Vite)
│       ├── ⚡ vite.config.ts        ← Configuración Vite
│       ├── 🎨 tailwind.config.js    ← Tailwind CSS
│       ├── 📮 postcss.config.js     ← PostCSS
│       ├── 🔍 .eslintrc.json        ← Linting rules
│       ├── 🌍 .env.example          ← Variables de entorno
│       ├── 🐳 Dockerfile            ← Imagen Docker
│       ├── 🌐 public/
│       │   └── index.html            ← HTML raíz
│       │
│       └── src/
│           ├── 📋 types/            ← TypeScript types
│           │   ├── game.ts           🎮 Tipos juego
│           │   └── api.ts            🌐 Tipos API
│           │
│           ├── 🌐 services/         ← Servicios
│           │   ├── api.ts            📡 Cliente HTTP
│           │   └── gameService.ts    🎯 Lógica juego
│           │
│           ├── 🎣 hooks/            ← Custom Hooks
│           │   ├── useGame.ts        🎮 Estado partida
│           │   └── useTheme.ts       🎨 Gestión temas
│           │
│           ├── 🧩 components/       ← React Componentes
│           │   ├── Board/
│           │   │   ├── BoardComponent.tsx  ♞ Tablero 8x8
│           │   │   ├── Square.tsx          ⬜ Casilla
│           │   │   └── Piece.tsx           ♟️ Pieza
│           │   ├── MoveHistory/
│           │   │   └── MoveHistoryPanel.tsx  📜 Historial
│           │   ├── GameInfo/
│           │   │   ├── CapturedPieces.tsx   🎖️ Capturas
│           │   │   └── GameTimer.tsx        ⏱️ Cronómetro
│           │   └── Layout/
│           │       └── MainLayout.tsx       📐 Layout
│           │
│           ├── 📄 pages/            ← Páginas
│           │   ├── HomePage.tsx      🏠 Inicio
│           │   └── GamePage.tsx      🎮 Juego
│           │
│           ├── 🎨 styles/           ← Estilos
│           │   └── tailwind.css      💎 Tailwind global
│           │
│           ├── App.tsx              ← Componente raíz
│           └── main.tsx             ← Entry point React
│
└── 🐳 DOCKER
    ├── backend/Dockerfile           ← Backend container
    └── frontend/Dockerfile          ← Frontend container
```

---

## 📊 Archivos por Categoría

### 🎯 **DOCUMENTACIÓN** (6 archivos)

| Archivo | Propósito | Líneas |
|---------|----------|--------|
| README.md | Guía completa, características, instalación | ~200 |
| QUICKSTART.md | Inicio rápido (10 min setup) | ~150 |
| ARCHITECTURE.md | Explicación de hexagonal, patrones SOLID | ~300 |
| SCALABILITY.md | Plan 5 fases escalabilidad | ~250 |
| SUMARIO.md | Resumen ejecutivo del proyecto | ~350 |
| INDEX.md | Este archivo - mapa visual | ~400 |

### 🖥️ **BACKEND** (24 archivos)

#### Configuración (5)
```
backend/package.json
backend/tsconfig.json
backend/jest.config.js
backend/.eslintrc.json
backend/Dockerfile
```

#### Dominio (6)
```
backend/src/domain/entities/Piece.ts
backend/src/domain/entities/Move.ts
backend/src/domain/entities/Board.ts
backend/src/domain/entities/Game.ts
backend/src/domain/services/ChessRulesEngine.ts
backend/src/domain/ports/Ports.ts
```

#### Aplicación (5)
```
backend/src/application/usecases/CreateGameUseCase.ts
backend/src/application/usecases/MakeMoveUseCase.ts
backend/src/application/usecases/GetGameStatusUseCase.ts
backend/src/application/usecases/AnalyzePositionUseCase.ts
backend/src/application/dto/GameDTOs.ts
```

#### Infraestructura (6)
```
backend/src/infrastructure/controllers/GameController.ts
backend/src/infrastructure/repositories/GameRepositoryImpl.ts
backend/src/infrastructure/adapters/OllamaAnalysisAdapter.ts
backend/src/infrastructure/routes/gameRoutes.ts
backend/src/infrastructure/database/Database.ts
backend/src/infrastructure/middleware/errorHandler.ts
```

#### Utilidades (2)
```
backend/src/shared/exceptions/ChessExceptions.ts
backend/src/shared/constants/ChessConstants.ts
backend/src/shared/utils/FenParser.ts
```

#### Tests (3)
```
backend/tests/unit/ChessRulesEngine.test.ts
backend/tests/unit/Board.test.ts
backend/tests/integration/GameController.test.ts
```

#### Punto de Entrada (1)
```
backend/src/index.ts
```

### 💻 **FRONTEND** (21 archivos)

#### Configuración (8)
```
frontend/package.json
frontend/tsconfig.json
frontend/tsconfig.node.json
frontend/vite.config.ts
frontend/tailwind.config.js
frontend/postcss.config.js
frontend/.eslintrc.json
frontend/Dockerfile
```

#### Tipos (2)
```
frontend/src/types/game.ts
frontend/src/types/api.ts
```

#### Servicios (2)
```
frontend/src/services/api.ts
frontend/src/services/gameService.ts
```

#### Hooks (2)
```
frontend/src/hooks/useGame.ts
frontend/src/hooks/useTheme.ts
```

#### Componentes (6)
```
frontend/src/components/Board/BoardComponent.tsx
frontend/src/components/Board/Square.tsx
frontend/src/components/Board/Piece.tsx
frontend/src/components/MoveHistory/MoveHistoryPanel.tsx
frontend/src/components/GameInfo/CapturedPieces.tsx
frontend/src/components/GameInfo/GameTimer.tsx
frontend/src/components/Layout/MainLayout.tsx
```

#### Páginas (2)
```
frontend/src/pages/HomePage.tsx
frontend/src/pages/GamePage.tsx
```

#### Estilos (1)
```
frontend/src/styles/tailwind.css
```

#### Aplicación (2)
```
frontend/src/App.tsx
frontend/src/main.tsx
```

#### HTML (1)
```
frontend/public/index.html
```

### 🐳 **DEVOPS** (3 archivos)

```
docker-compose.yml
backend/Dockerfile
frontend/Dockerfile
```

### 🔧 **CONFIGURACIÓN GLOBAL** (1 archivo)

```
.gitignore
```

---

## 📈 Estadísticas Totales

### **Cantidad de Archivos**
| Categoría | Cantidad |
|-----------|----------|
| Documentación | 6 |
| Backend | 24 |
| Frontend | 21 |
| DevOps | 3 |
| Config | 1 |
| **TOTAL** | **55 archivos** |

### **Líneas de Código**
| Categoría | Líneas |
|-----------|--------|
| Backend (código) | ~2,000 |
| Backend (tests) | ~500 |
| Frontend | ~1,850 |
| Config/Docker | ~300 |
| Documentación | ~1,250 |
| **TOTAL** | **~5,900 líneas** |

### **Tecnologías**
- **TypeScript**: 100% del código
- **Node.js/Express**: Backend
- **React**: Frontend
- **Tailwind CSS**: Estilos
- **Jest**: Testing
- **Vite**: Build tool
- **Docker**: Containerización

---

## 🚀 Cómo Navegar por el Proyecto

### 1️⃣ **Para Empezar** (5 min)
- Leer: `README.md`
- Leer: `QUICKSTART.md`
- Ejecutar: `docker-compose up -d`

### 2️⃣ **Entender la Arquitectura** (20 min)
- Leer: `ARCHITECTURE.md`
- Explorar: `backend/src/domain/` → Lógica pura
- Explorar: `backend/src/application/` → Casos de uso
- Explorar: `backend/src/infrastructure/` → Implementación

### 3️⃣ **Entender el Frontend** (15 min)
- Explorar: `frontend/src/types/` → Tipos TypeScript
- Explorar: `frontend/src/hooks/` → Gestión de estado
- Explorar: `frontend/src/components/` → UI Componentes
- Explorar: `frontend/src/pages/` → Páginas principales

### 4️⃣ **Ejecutar Tests** (5 min)
- `cd backend && npm run test`
- Ver cobertura: `npm run test:coverage`

### 5️⃣ **Desarrollo** (Continuo)
- Terminal 1: `cd backend && npm run dev` (puerto 3000)
- Terminal 2: `cd frontend && npm run dev` (puerto 5173)
- Terminal 3: `ollama serve` (opcional, puerto 11434)

### 6️⃣ **Deployar** (10 min)
- Leer: `SCALABILITY.md`
- Ejecutar: `docker-compose -f docker-compose.yml up -d`
- Configurar: Variables de entorno en `.env`

---

## 🎨 Paleta de Colores por Categoría

- 💎 **DOMAIN** - Lógica pura, sin dependencias
- 📱 **APPLICATION** - Casos de uso, orquestación
- 🔌 **INFRASTRUCTURE** - Frameworks, adapters
- 🎁 **SHARED** - Utilidades, excepciones
- 🌐 **SERVICES** - Llamadas HTTP
- 🎣 **HOOKS** - React custom hooks
- 🧩 **COMPONENTS** - React UI
- 🧪 **TESTS** - Jest tests
- 🐳 **DOCKER** - Containerización

---

## 📞 Relaciones entre Archivos

### Backend - Flujo de Datos

```
User Request (API)
        ↓
GameController (controlador)
        ↓
CreateGameUseCase / MakeMoveUseCase (orquestación)
        ↓
ChessRulesEngine (validación)
        ↓
Game / Board (entidades)
        ↓
GameRepositoryImpl (persistencia)
```

### Frontend - Flujo de Datos

```
User Interaction (click/drag)
        ↓
Square / BoardComponent (UI)
        ↓
useGame Hook (estado)
        ↓
gameService (API call)
        ↓
API Response → useGame → BoardComponent → Re-render
```

---

## 🔑 Archivos Clave por Funcionalidad

### ✅ **Validación de Movimientos**
- `backend/src/domain/services/ChessRulesEngine.ts` - Motor
- `backend/tests/unit/ChessRulesEngine.test.ts` - Tests
- `backend/src/domain/entities/Board.ts` - Estado

### ✅ **API REST**
- `backend/src/infrastructure/controllers/GameController.ts` - Endpoints
- `backend/src/infrastructure/routes/gameRoutes.ts` - Routing
- `frontend/src/services/api.ts` - Cliente

### ✅ **Tablero Interactivo**
- `frontend/src/components/Board/BoardComponent.tsx` - Tablero
- `frontend/src/components/Board/Square.tsx` - Casilla
- `frontend/src/hooks/useGame.ts` - Estado

### ✅ **Integración IA**
- `backend/src/infrastructure/adapters/OllamaAnalysisAdapter.ts` - Adapter
- `backend/src/application/usecases/AnalyzePositionUseCase.ts` - Caso uso
- `backend/src/shared/utils/FenParser.ts` - FEN notation

### ✅ **Temas y UI**
- `frontend/src/hooks/useTheme.ts` - Gestión temas
- `frontend/src/styles/tailwind.css` - Estilos globales
- `frontend/tailwind.config.js` - Configuración

### ✅ **Testing**
- `backend/tests/unit/ChessRulesEngine.test.ts` - 100+ tests
- `backend/tests/unit/Board.test.ts` - 50+ tests
- `backend/tests/integration/GameController.test.ts` - 30+ tests

---

## 🌳 Árbol de Dependencias

```
index.ts (server)
├── express app
├── gameRoutes.ts
│   └── GameController.ts
│       ├── CreateGameUseCase.ts
│       │   └── GameRepository port
│       ├── MakeMoveUseCase.ts
│       │   ├── ChessRulesEngine.ts
│       │   └── GameRepository port
│       ├── GetGameStatusUseCase.ts
│       │   └── GameRepository port
│       └── AnalyzePositionUseCase.ts
│           └── GameAnalysisAdapter port
├── middleware/errorHandler.ts
└── CORS, JSON parser
```

---

## ✨ Notas Importantes

### 🚨 **Archivos Críticos** (NO BORRAR)
1. `backend/src/domain/services/ChessRulesEngine.ts` - Motor de ajedrez
2. `backend/src/domain/entities/Game.ts` - Agregado raíz
3. `frontend/src/hooks/useGame.ts` - Estado principal
4. `backend/src/application/usecases/MakeMoveUseCase.ts` - Orquestación

### 📝 **Archivos para Modificar Primero**
1. `backend/.env.example` → `backend/.env` (producción)
2. `frontend/.env.example` → `frontend/.env` (API URL)
3. `docker-compose.yml` (puertos, versiones)

### 🔒 **Archivos NO Modificables** (Estructura)
- `backend/src/domain/` - Lógica pura
- `backend/src/application/` - Contrato de casos uso
- `frontend/src/types/` - Tipos compartidos

### 📦 **Archivos para Agregar Dependencias**
- `backend/package.json` - npm packages backend
- `frontend/package.json` - npm packages frontend

---

## 🎯 Roadmap de Exploración

**Si eres nuevo:**
```
1. README.md (5 min)
2. QUICKSTART.md (5 min)
3. ARCHITECTURE.md (15 min)
4. Ejecutar: docker-compose up (2 min)
5. Navegar: http://localhost:5173 (3 min)
TOTAL: 30 minutos para tener app funcionando
```

**Si quieres contribuir:**
```
1. ARCHITECTURE.md (15 min)
2. backend/src/domain/ (30 min)
3. backend/src/application/ (20 min)
4. backend/src/infrastructure/ (20 min)
5. frontend/src/ (30 min)
6. backend/tests/ (30 min)
TOTAL: 2.5 horas para entender completamente
```

**Si quieres scalear:**
```
1. SCALABILITY.md (30 min)
2. ARCHITECTURE.md (15 min)
3. backend/src/infrastructure/ (30 min)
4. docker-compose.yml (15 min)
TOTAL: 1.5 horas para roadmap de escalabilidad
```

---

## 📞 Resumen de Carpetas

| Carpeta | Propósito | # Archivos |
|---------|----------|-----------|
| `backend/src/domain/` | Lógica de negocio | 6 |
| `backend/src/application/` | Casos de uso | 5 |
| `backend/src/infrastructure/` | Implementación frameworks | 6 |
| `backend/src/shared/` | Utilidades globales | 3 |
| `backend/tests/` | Suite de tests | 3 |
| `frontend/src/types/` | TypeScript types | 2 |
| `frontend/src/services/` | Servicios HTTP | 2 |
| `frontend/src/hooks/` | Custom hooks | 2 |
| `frontend/src/components/` | UI components | 7 |
| `frontend/src/pages/` | Páginas | 2 |
| `frontend/src/styles/` | CSS global | 1 |
| `frontend/public/` | Static files | 1 |

---

## 🎓 Conclusión

Este proyecto contiene **55 archivos cuidadosamente organizados** siguiendo los principios de **Arquitectura Hexagonal**, con una clara separación entre:

- 💎 **Lógica pura** (domain)
- 📱 **Orquestación** (application)
- 🔌 **Implementación** (infrastructure)

Cada archivo tiene un propósito específico y se puede navegar fácilmente usando este índice como mapa de ruta.

**¡Bienvenido! Que disfrutes explorando el código! ♟️**
