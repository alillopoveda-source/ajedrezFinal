# 🏗️ DOCUMENTACIÓN DE ARQUITECTURA

## Arquitectura Hexagonal (Puertos y Adaptadores)

Esta aplicación implementa la **Arquitectura Hexagonal**, también conocida como "Puertos y Adaptadores". Es una arquitectura que enfatiza mantener la lógica de negocio aislada de las dependencias externas.

### Diagrama General

```
┌─────────────────────────────────────────────────────────┐
│                   APLICACIÓN EXTERNA                     │
│              (HTTP Clients, Frontend)                    │
└────────────────────┬────────────────────────────────────┘
                     │ HTTP
                     ▼
        ┌────────────────────────────────┐
        │    CONTROLADOR HTTP            │ ◄─── ADAPTADOR
        │   (GameController)             │      ENTRADA
        └────────────────┬───────────────┘
                         │
          ┌──────────────▼──────────────┐
          │  CASOS DE USO               │
          │  (Application Layer)        │
          │  - CreateGameUseCase        │
          │  - MakeMoveUseCase          │
          │  - AnalyzePositionUseCase   │
          └──────────────┬──────────────┘
                         │
          ┌──────────────▼──────────────┐
          │   LÓGICA DE NEGOCIO         │
          │   (Domain Layer)            │
          │  - ChessRulesEngine         │
          │  - Board, Piece, Game       │
          │  - Validaciones             │
          └──────────────┬──────────────┘
                         │
        ┌────────────────┴───────────────┐
        │                                │
        ▼                                ▼
    ┌─────────────┐              ┌──────────────┐
    │ Repositorio │              │  Adaptador   │
    │    (BD)     │ ◄── PUERTOS  │   (Ollama)   │
    │             │              │              │
    └─────────────┘              └──────────────┘
    ◄──── ADAPTADORES SALIDA ────►
```

---

## 🎯 Capas de la Arquitectura

### 1. **Capa de Dominio (Domain Layer)** ⭐

**Ubicación:** `backend/src/domain/`

**Responsabilidades:**
- Lógica de negocio pura
- Independiente de frameworks
- Sin dependencias externas
- Reglas de ajedrez invariables

**Componentes:**
- `entities/`: Piece, Board, Game, Move
- `services/`: ChessRulesEngine
- `ports/`: Interfaces de contrato (GameRepository, GameAnalysisAdapter)

**Características:**
✅ No importa Express, Axios, etc
✅ Completamente testeable
✅ Portable a otros contextos
✅ Reglas consistentes

**Ejemplo:**
```typescript
// Domain - Pura lógica de negocio
export class ChessRulesEngine {
  static validateMove(board: Board, from: string, to: string, color: Color): void {
    // Validar movimiento sin conocer HTTP, BD, etc
  }
}
```

---

### 2. **Capa de Aplicación (Application Layer)**

**Ubicación:** `backend/src/application/`

**Responsabilidades:**
- Coordinar casos de uso
- Orquestar la lógica del dominio
- Transformar DTOs
- Manejo de transacciones lógicas

**Componentes:**
- `usecases/`: CreateGameUseCase, MakeMoveUseCase, etc
- `dto/`: Data Transfer Objects

**Características:**
✅ Orquesta el dominio
✅ Define casos de uso del negocio
✅ Aislada de frameworks
✅ Testeable independientemente

**Ejemplo:**
```typescript
// Application - Coordina dominio
export class MakeMoveUseCase {
  execute(dto: MakeMoveDTO): Promise<MoveResponseDTO> {
    // Validar con dominio
    ChessRulesEngine.validateMove(...)
    
    // Persistir resultado
    await this.gameRepository.update(game)
    
    // Retornar DTO
    return mapToDTO(game)
  }
}
```

---

### 3. **Capa de Infraestructura (Infrastructure Layer)**

**Ubicación:** `backend/src/infrastructure/`

**Responsabilidades:**
- Implementar puertos
- Conectar con frameworks
- Persistencia de datos
- Integraciones externas

**Componentes:**
- `controllers/`: GameController (Express routes)
- `repositories/`: Implementación de GameRepository
- `adapters/`: OllamaAnalysisAdapter, etc
- `routes/`: Configuración de rutas
- `database/`: Conexiones BD

**Características:**
✅ Implementa puertos del dominio
✅ Conoce Express, Axios, BD
✅ Aisla detalles de infraestructura
✅ Fácil de cambiar

**Ejemplo:**
```typescript
// Infrastructure - Implementa puertos
export class GameRepositoryImpl implements GameRepository {
  async save(game: Game): Promise<void> {
    // Detalles de cómo guardar en BD
    await db.query('INSERT INTO games ...')
  }
}
```

---

## 🔌 Puertos y Adaptadores

### Puertos (Interfaces)

Son los contratos que define el dominio. Se encuentran en `domain/ports/`:

```typescript
// Puerto: Interfaz que el dominio necesita
export interface GameRepository {
  save(game: Game): Promise<void>
  getById(gameId: string): Promise<Game | null>
  update(game: Game): Promise<void>
}

export interface GameAnalysisAdapter {
  analyzePosition(fen: string): Promise<AnalysisResult>
  isAvailable(): Promise<boolean>
}
```

**Ventajas:**
- El dominio NO depende de implementaciones
- Fácil de cambiar implementaciones
- Múltiples adaptadores posibles

### Adaptadores (Implementaciones)

Son las implementaciones concretas de los puertos. Se encuentran en `infrastructure/`:

```typescript
// Adaptador 1: En Memoria
export class InMemoryGameRepository implements GameRepository {
  private games: Map<string, Game>
  async save(game: Game) { /* impl */ }
}

// Adaptador 2: PostgreSQL
export class PostgresGameRepository implements GameRepository {
  async save(game: Game) { /* impl */ }
}

// Adaptador 3: Ollama
export class OllamaAnalysisAdapter implements GameAnalysisAdapter {
  async analyzePosition(fen: string) { /* impl */ }
}
```

**Cambiar adaptador es trivial:**
```typescript
// Antes
const repository = new InMemoryGameRepository()

// Después
const repository = new PostgresGameRepository()
// Todo sigue funcionando igual
```

---

## 📊 Flujo de una Petición HTTP

```
1. Cliente HTTP                    2. Controlador
   POST /api/games/id/moves           |
   {"from":"e2","to":"e4"}            ▼
                                   GameController
                                   .makeMove(req)
                                       |
3. Caso de Uso                         |
   MakeMoveUseCase                  ◄─┘
   .execute(dto)
       |
       ▼
   - Validar turno
   - Obtener partida del repo
   - Crear Move
       |
       ▼
4. Dominio
   ChessRulesEngine
   .validateMove()
       |
       ▼
   - Validar según reglas
   - Detectar jaque mate
   - Actualizar Board
       |
       ▼
5. Persistir
   gameRepository.update(game)
       |
       ▼
6. Respuesta
   MoveResponseDTO
   ▼
   HTTP 200 OK
```

---

## 🧪 Testing por Capas

### Tests de Dominio (Unit)

```typescript
// Sin dependencias externas
describe('ChessRulesEngine', () => {
  it('debe permitir movimiento válido', () => {
    const board = new Board()
    expect(() => {
      ChessRulesEngine.validateMove(board, 'e2', 'e4', Color.WHITE)
    }).not.toThrow()
  })
})
```

✅ Rápidos, deterministas, sin I/O

### Tests de Aplicación (Integration)

```typescript
// Testa casos de uso con mocks de repositorio
describe('MakeMoveUseCase', () => {
  it('debe ejecutar movimiento válido', async () => {
    const mockRepo = new InMemoryGameRepository()
    const useCase = new MakeMoveUseCase(mockRepo)
    
    const result = await useCase.execute({
      gameId: '123',
      from: 'e2',
      to: 'e4'
    })
    
    expect(result.success).toBe(true)
  })
})
```

✅ Testa coordinación de componentes

### Tests de Infraestructura (Integration)

```typescript
// Testa controladores, routing, etc
describe('GameController', () => {
  it('debe retornar 200 al crear partida', async () => {
    const res = await request(app)
      .post('/api/games')
      .send({ whiteName: 'A', blackName: 'B' })
    
    expect(res.status).toBe(201)
  })
})
```

✅ Testa casos reales HTTP

---

## 🔄 Dependencias (Inversión)

### ❌ SIN Arquitectura Hexagonal

```
Controlador → Repositorio → Base de Datos
                ↓
         Depende de implementación concreta
         Difícil de testear
         Acoplado
```

### ✅ CON Arquitectura Hexagonal

```
Controlador → Caso de Uso → Dominio
              ↓              ↓
           Puertos      (independiente)
              ↓
          Adaptadores
         (PostgreSQL, Ollama, etc)
         
Fácil de cambiar
Fácil de testear
Desacoplado
```

---

## 📁 Estructura de Carpetas Detallada

```
backend/src/
│
├── domain/                     # Lógica de negocio pura
│   ├── entities/              # Objetos de negocio
│   │   ├── Piece.ts           # Pieza individual
│   │   ├── Board.ts           # Tablero 8x8
│   │   ├── Game.ts            # Partida completa
│   │   └── Move.ts            # Movimiento
│   │
│   ├── services/              # Lógica compleja
│   │   └── ChessRulesEngine.ts # Motor de validación
│   │
│   └── ports/                 # Contratos (interfaces)
│       └── Ports.ts           # GameRepository, GameAnalysisAdapter
│
├── application/               # Orquestación
│   ├── usecases/             # Casos de uso
│   │   ├── CreateGameUseCase.ts
│   │   ├── MakeMoveUseCase.ts
│   │   ├── GetGameStatusUseCase.ts
│   │   └── AnalyzePositionUseCase.ts
│   │
│   └── dto/                  # Transferencia de datos
│       └── GameDTOs.ts
│
├── infrastructure/           # Frameworks y externos
│   ├── controllers/          # HTTP handlers
│   │   └── GameController.ts
│   │
│   ├── repositories/         # Implementaciones BD
│   │   └── GameRepositoryImpl.ts
│   │
│   ├── adapters/            # Integraciones
│   │   └── OllamaAnalysisAdapter.ts
│   │
│   ├── routes/              # Routing
│   │   └── gameRoutes.ts
│   │
│   └── database/            # Conexiones
│       └── Database.ts
│
├── shared/                  # Utilidades comunes
│   ├── exceptions/          # Errores personalizados
│   │   └── ChessExceptions.ts
│   │
│   ├── constants/           # Constantes
│   │   └── ChessConstants.ts
│   │
│   └── utils/              # Helpers
│       └── FenParser.ts
│
└── index.ts               # Punto de entrada
```

---

## 🎨 Principios SOLID

### S - Single Responsibility
```typescript
// ✅ Bien: Cada clase tiene una responsabilidad
export class Board { /* solo gestiona el tablero */ }
export class ChessRulesEngine { /* solo valida reglas */ }
export class GameRepository { /* solo persiste */ }

// ❌ Mal:
export class GameManager {
  // Validar movimientos
  // Guardar en BD
  // Analizar posición
  // (demasiadas responsabilidades)
}
```

### O - Open/Closed
```typescript
// ✅ Bien: Abierto para extensión, cerrado para modificación
export interface GameRepository {
  save(game: Game): Promise<void>
}

// Agregar nuevo repositorio SIN modificar código existente
export class MongoGameRepository implements GameRepository { }
```

### L - Liskov Substitution
```typescript
// ✅ Bien: Implementaciones intercambiables
const repo: GameRepository = new PostgresGameRepository()
// Puede cambiarse a:
const repo: GameRepository = new MongoGameRepository()
// Todo sigue funcionando igual
```

### I - Interface Segregation
```typescript
// ✅ Bien: Interfaces específicas
export interface GameRepository {
  save(game: Game): Promise<void>
  getById(id: string): Promise<Game | null>
}

// ❌ Mal: Interfaz gorda
export interface Repository {
  save(any): Promise<void>
  get(any): Promise<any>
  update(any): Promise<void>
  delete(any): Promise<void>
  // ... 20 métodos más
}
```

### D - Dependency Inversion
```typescript
// ✅ Bien: Dependencia en abstracción (interfaz)
export class MakeMoveUseCase {
  constructor(private gameRepository: GameRepository) { }
  // No depende de PostgresGameRepository específicamente
}

// ❌ Mal: Dependencia en concreción
export class MakeMoveUseCase {
  private repo = new PostgresGameRepository()
  // Acoplado a PostgreSQL
}
```

---

## 🚀 Extensibilidad

### Agregar nueva funcionalidad

**Ejemplo: Soporte para Chess960**

1. **Dominio:**
```typescript
// domain/entities/Variant.ts
export class Chess960Board extends Board {
  private randomizeSetup() { /* nueva lógica */ }
}

// domain/services/Chess960RulesEngine.ts
export class Chess960RulesEngine extends ChessRulesEngine {
  static validateCastling() { /* reglas especiales */ }
}
```

2. **Aplicación:**
```typescript
// application/usecases/CreateChess960GameUseCase.ts
export class CreateChess960GameUseCase {
  async execute(dto): Promise<GameDTO> {
    const game = new Game()
    game.board = new Chess960Board()
    // ...
  }
}
```

3. **Infraestructura:**
```typescript
// infrastructure/routes/gameRoutes.ts
router.post('/games/chess960', createChess960GameHandler)
```

**Resultado:** Nueva funcionalidad sin modificar código existente ✅

---

## 📈 Mantenibilidad

- **Cambios en BD:** Solo modificar `infrastructure/repositories/`
- **Cambios en API:** Solo modificar `infrastructure/controllers/`
- **Cambios en reglas:** Modificar `domain/services/ChessRulesEngine`
- **Nuevas integraciones:** Agregar adaptador en `infrastructure/adapters/`

---

## 🎓 Conclusión

La Arquitectura Hexagonal permite:

✅ **Testear** la lógica sin dependencias externas
✅ **Cambiar** implementaciones sin afectar el core
✅ **Escalar** agregando nuevas funcionalidades
✅ **Mantener** código limpio y organizado
✅ **Colaborar** con equipos trabajando en paralelo

Es especialmente útil en **dominios complejos** como el ajedrez, donde la lógica es invariable pero los detalles técnicos varían.

---

**Más información:** https://en.wikipedia.org/wiki/Hexagonal_architecture_(software)
