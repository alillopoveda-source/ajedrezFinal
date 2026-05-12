# 📈 PLAN DE ESCALABILIDAD

## Crecimiento del Proyecto: Fases

### 🔵 FASE 1: Actual (MVP)

**Estado:** Partidas básicas, un usuario, almacenamiento en memoria

```
Usuario → Frontend → Backend (Node.js) → Memoria
                        ↓
                     Ollama (local)
```

**Limitaciones:**
- Almacenamiento en memoria (se pierde al reiniciar)
- Solo partidas locales
- Sin autenticación
- Análisis básico

---

### 🟡 FASE 2: Persistencia (Próximas 2-4 semanas)

**Objetivo:** Escalar a múltiples usuarios simultáneos

#### Cambios de Arquitectura:

1. **Base de Datos**
```typescript
// De: InMemoryGameRepository
// A: PostgresGameRepository

// Backend/.env
DATABASE_URL=postgresql://user:pass@postgres:5432/chess

// Migraciones
CREATE TABLE games (
  id UUID PRIMARY KEY,
  fen TEXT,
  moves JSONB,
  status VARCHAR,
  white_player VARCHAR,
  black_player VARCHAR,
  created_at TIMESTAMP
);

CREATE INDEX idx_games_status ON games(status);
CREATE INDEX idx_games_players ON games(white_player, black_player);
```

2. **Caché (Redis)**
```typescript
// infrastructure/adapters/RedisAdapter.ts
export class RedisCacheAdapter implements CacheAdapter {
  async get<T>(key: string): Promise<T | null> {
    // Caché de 5min para estado de partida
  }
  
  async set<T>(key: string, value: T, ttl = 300): Promise<void> {
    // TTL de 5 minutos
  }
}
```

3. **Docker Compose actualizado**
```yaml
services:
  backend:
    # ... mismo
  postgres:
    image: postgres:15
    volumes:
      - postgres_data:/var/lib/postgresql/data
    environment:
      POSTGRES_PASSWORD: secret
  redis:
    image: redis:7-alpine
    ports:
      - "6379:6379"
```

4. **Performance**
```
Cambio:                    Mejora
In-Memory → PostgreSQL     Persistencia duradera
            + Redis        Cache en 5 min (100x+ rápido)
            + Índices      Queries optimizadas
```

**Métrica:** Soporta ~1,000 partidas simultáneas

---

### 🟠 FASE 3: Matchmaking Online (Meses 2-3)

**Objetivo:** Sistema de pareamiento (ranking, búsqueda de rivales)

#### Arquitectura:

1. **Autenticación**
```typescript
// domain/entities/User.ts
export class User {
  id: string
  username: string
  email: string
  rating: number // Elo rating
  wins: number
  losses: number
}

// infrastructure/adapters/AuthAdapter.ts
// JWT tokens, OAuth, etc
```

2. **Queue de Matchmaking**
```typescript
// application/usecases/FindMatchUseCase.ts
export class FindMatchUseCase {
  async execute(userId: string): Promise<GameId> {
    // 1. Agregar a cola
    await matchmakingQueue.add(userId)
    
    // 2. Esperar emparejamiento (timeout 30s)
    // 3. Crear partida si hay rival
    // 4. Retornar gameId
  }
}
```

3. **WebSockets (Tiempo Real)**
```typescript
// infrastructure/adapters/WebSocketAdapter.ts
export class WebSocketAdapter implements NotificationAdapter {
  onPlayerMove(gameId: string, move: string) {
    // Notificar al otro jugador en tiempo real
    socket.emit('move', { gameId, move })
  }
}
```

4. **Rating/Elo**
```typescript
// domain/services/EloRatingService.ts
export class EloRatingService {
  calculateNewRating(
    currentRating: number,
    opponentRating: number,
    result: 'win' | 'loss' | 'draw'
  ): number {
    // Algoritmo Elo estándar
  }
}
```

**Composición:**
```
┌─────────┐    WebSocket      ┌─────────┐
│ Player1 │◄─────────────────►│ Server  │
└─────────┘                   └────┬────┘
                                   │
┌─────────┐    WebSocket      ┌─────────┐
│ Player2 │◄─────────────────►│         │
└─────────┘                   └────┬────┘
                                   │
                             ┌──────▼──────┐
                             │  Redis Queue│
                             │ (Matchmaking)│
                             └──────┬──────┘
                                    │
                             ┌──────▼──────┐
                             │ PostgreSQL  │
                             │ (Ratings)   │
                             └─────────────┘
```

**Métrica:** Soporta ~10,000 partidas simultáneas

---

### 🔴 FASE 4: Escalabilidad Horizontal (Meses 4-6)

**Objetivo:** Escalar a millones de usuarios

#### Cambios:

1. **Microservicios**
```
┌──────────────────────────────────────────┐
│          API Gateway                     │
│    (Load Balancing, Rate Limiting)       │
└──────────────────────────────────────────┘
    │              │               │
    ▼              ▼               ▼
┌─────────┐  ┌──────────┐  ┌────────────┐
│ Game    │  │ Auth     │  │ Ranking    │
│ Service │  │ Service  │  │ Service    │
└─────────┘  └──────────┘  └────────────┘
    │              │               │
    └──────────────┼───────────────┘
                   │
    ┌──────────────┼────────────────┐
    ▼              ▼                ▼
┌─────────┐  ┌──────────┐  ┌─────────────┐
│Message  │  │Database  │  │ Cache       │
│ Broker  │  │Cluster   │  │ Cluster     │
│(Kafka)  │  │(Sharded) │  │(Redis)      │
└─────────┘  └──────────┘  └─────────────┘
```

2. **Message Broker (Kafka)**
```typescript
// infrastructure/adapters/KafkaAdapter.ts
export class KafkaEventAdapter {
  publishGameStarted(gameId: string, players: Player[]) {
    // Event: game.started
    // Consumidores: Ranking Service, Analytics, etc
  }
  
  publishMoveMade(gameId: string, move: Move) {
    // Event: move.made
    // Consumidores: Notificaciones, Análisis, Replay
  }
}
```

3. **Sharding (BD)**
```
Usuario ID: 1-1000000     →  Shard 1
Usuario ID: 1000001-2000000 →  Shard 2
Usuario ID: 2000001-3000000 →  Shard 3
```

4. **CDN para Frontend**
```
Static Assets (JS, CSS) → Cloudflare CDN
API Calls → API Gateway (regional)
```

**Infraestructura:**
```
AWS/GCP/Azure
├── Kubernetes (Orquestación)
├── RDS (PostgreSQL Multi-AZ)
├── ElastiCache (Redis Cluster)
├── ELB (Load Balancer)
├── CloudFront/Akamai (CDN)
└── CloudWatch (Monitoring)
```

**Métrica:** Soporta ~1,000,000 partidas simultáneas

---

### 🟣 FASE 5: Características Avanzadas (Largo Plazo)

1. **Análisis Avanzado con IA**
   - Integrar stockfish/lichess API
   - ML para predicción de movimientos
   - Análisis profundo asíncrono

2. **Social Features**
   - Comunidades
   - Torneos online
   - Comentarios en vivo
   - Streaming

3. **Mobile Apps**
   - React Native
   - Offline mode
   - Push notifications

4. **Analytics**
   - Estadísticas de juego
   - Heatmaps
   - Machine Learning insights

---

## 🔧 Estrategia de Migración

### De FASE 1 → FASE 2:

**Paso 1: Configurar BD**
```bash
# 1. Crear contenedor PostgreSQL
docker run -d -p 5432:5432 \
  -e POSTGRES_PASSWORD=secret \
  postgres:15

# 2. Ejecutar migraciones
npm run migrate
```

**Paso 2: Implementar adaptador**
```typescript
// Cambiar repositorio
const gameRepository = new PostgresGameRepository()
// Sin cambiar cases de uso ni dominio
```

**Paso 3: Tests**
```bash
# Tests deben pasar sin modificar
npm run test
npm run test:coverage
```

**Resultado:** El cambio es **invisible** para la mayoría del código ✅

---

## 📊 Capacidad por Fase

| Fase | Partidas Simultáneas | Users Activos | Latencia | Infraestructura |
|------|---------------------|--------------|---------|-----------------|
| 1    | 100                 | 10-50        | <100ms  | 1 VM            |
| 2    | 10,000              | 1,000        | <200ms  | VM + RDS + Redis|
| 3    | 100,000             | 10,000       | <300ms  | 3-5 VMs + LB    |
| 4    | 1,000,000           | 100,000+     | <500ms  | K8s + Sharding  |
| 5    | 10,000,000          | 1,000,000+   | <1s     | Global Infra    |

---

## 💰 Estimación de Costos

| Fase | Servidor | BD | Cache | Mensajería | Mensual |
|------|----------|-----|-------|------------|---------|
| 1    | $10      | -   | -     | -          | $10     |
| 2    | $50      | $30 | $10   | -          | $90     |
| 3    | $200     | $100| $50   | -          | $350    |
| 4    | $500     | $500| $200  | $100       | $1,300  |
| 5    | $2,000+  | $2,000+| $1,000+| $500+  | $5,500+ |

---

## 🎯 Recomendaciones Actuales

### ✅ Hacer AHORA (FASE 1-2)

- [x] Arquitectura hexagonal (ya hecho)
- [x] Tests exhaustivos (ya hecho)
- [ ] Agregar PostgreSQL
- [ ] Implementar Redis caché
- [ ] JWT autenticación
- [ ] Rate limiting

### ⏸️ Hacer DESPUÉS (FASE 3)

- WebSockets
- Matchmaking queue
- Elo rating system
- User profiles

### ❌ NO Hacer aún (FASE 4+)

- Microservicios
- Kafka/Message queues
- Kubernetes
- Global infrastructure

---

## 🚀 Próximos Pasos

1. **Semana 1:** PostgreSQL + Migraciones
2. **Semana 2:** Redis caché + Auth
3. **Semana 3:** Tests integración + CI/CD
4. **Semana 4:** Deployment a producción (AWS/GCP)

---

## Conclusión

La arquitectura actual está diseñada para escalar sin reescribir código core. Cada fase se construye sobre la anterior sin cambiar la lógica de dominio.

**La inversión inicial en buena arquitectura paga dividendos en escalabilidad** ✨
