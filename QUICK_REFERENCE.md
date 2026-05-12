# 🚀 QUICK REFERENCE - COMANDOS ESENCIALES

> Hoja de referencia rápida con los comandos más usados.

---

## 📦 INSTALACIÓN INICIAL

```bash
# 1. Backend - Instalar dependencias
cd backend && npm install

# 2. Frontend - Instalar dependencias
cd frontend && npm install

# ✅ HECHO: Ambos directorios tienen node_modules/
```

---

## ▶️ EJECUTAR EN DESARROLLO

### Terminal 1 - Backend

```bash
cd backend
npm run dev
```

✅ Resultado: `Server running on port 3000`

### Terminal 2 - Frontend

```bash
cd frontend
npm run dev
```

✅ Resultado: `Local: http://localhost:5173`

### Terminal 3 - Ollama (Opcional)

```bash
ollama serve
```

✅ Resultado: Ollama lista en `http://localhost:11434`

---

## 🧪 TESTING

### Ejecutar todos los tests

```bash
cd backend
npm run test
```

✅ Esperado: 180+ tests pasando ✓

### Ejecutar tests en watch mode

```bash
cd backend
npm run test:watch
```

### Ver cobertura

```bash
cd backend
npm run test:coverage
```

### Tests específicos

```bash
# Solo ChessRulesEngine
npm run test ChessRulesEngine

# Solo Board
npm run test Board

# Solo integración
npm run test integration
```

---

## 🏗️ BUILD

### Backend - Compilar TypeScript

```bash
cd backend
npm run build
```

✅ Resultado: Carpeta `dist/` con JavaScript compilado

### Frontend - Build para producción

```bash
cd frontend
npm run build
```

✅ Resultado: Carpeta `dist/` lista para deployar

---

## 🐳 DOCKER

### Iniciar todos los servicios

```bash
docker-compose up -d
```

✅ Resultado:
- Backend en `http://localhost:3000`
- Frontend en `http://localhost:5173`
- Ollama en `http://localhost:11434`

### Detener servicios

```bash
docker-compose down
```

### Ver logs

```bash
docker-compose logs -f backend
docker-compose logs -f frontend
docker-compose logs -f ollama
```

### Reconstruir imágenes

```bash
docker-compose up -d --build
```

---

## 🔍 DEBUGGING

### Backend - Ver tipos TypeScript

```bash
cd backend
npm run check
```

### Frontend - Ver tipos TypeScript

```bash
cd frontend
npm run check
```

### Lint en Backend

```bash
cd backend
npm run lint
```

### Lint en Frontend

```bash
cd frontend
npm run lint
```

### Fix linting errors automáticamente

```bash
cd backend
npm run lint:fix

cd frontend
npm run lint:fix
```

---

## 🌐 API ENDPOINTS (cURL)

### Crear partida

```bash
curl -X POST http://localhost:3000/api/games \
  -H "Content-Type: application/json" \
  -d '{
    "players": ["White", "Black"],
    "timeLimit": 600
  }'
```

### Obtener estado partida

```bash
curl http://localhost:3000/api/games/GAME_ID
```

### Hacer movimiento

```bash
curl -X POST http://localhost:3000/api/games/GAME_ID/move \
  -H "Content-Type: application/json" \
  -d '{
    "from": "e2",
    "to": "e4"
  }'
```

### Analizar posición

```bash
curl -X POST http://localhost:3000/api/games/GAME_ID/analyze \
  -H "Content-Type: application/json" \
  -d '{}'
```

### Listar todas las partidas

```bash
curl http://localhost:3000/api/games
```

---

## 🔗 URLs IMPORTANTES

| Servicio | URL | Puerto |
|----------|-----|--------|
| Frontend | http://localhost:5173 | 5173 |
| Backend API | http://localhost:3000/api | 3000 |
| Ollama | http://localhost:11434/api | 11434 |

---

## 📋 ESTRUCTURA RÁPIDA

```
Ajedrez/
├── backend/          ← Node.js + Express
├── frontend/         ← React + Vite
├── README.md         ← Documentación
├── ARCHITECTURE.md   ← Explicación
└── docker-compose.yml ← Orquestación
```

---

## 🎯 FLUJO TÍPICO DE DESARROLLO

```bash
# 1. Instalar (una sola vez)
cd backend && npm install
cd ../frontend && npm install

# 2. Desarrollar (repetir)
# Terminal 1:
cd backend && npm run dev

# Terminal 2:
cd frontend && npm run dev

# Terminal 3:
cd backend && npm run test:watch

# 3. Cambios
# - Backend: Auto-reload con nodemon
# - Frontend: Auto-reload con Vite HMR
# - Tests: Auto-ejecución

# 4. Build final
cd backend && npm run build
cd ../frontend && npm run build

# 5. Deploy
docker-compose up -d
```

---

## ⚙️ CONFIGURACIÓN RÁPIDA

### Backend `.env`

```bash
cp backend/.env.example backend/.env
```

Editar variables:
```
PORT=3000
NODE_ENV=development
OLLAMA_URL=http://localhost:11434
```

### Frontend `.env`

```bash
cp frontend/.env.example frontend/.env
```

Editar variables:
```
VITE_API_URL=http://localhost:3000
```

---

## 🐛 TROUBLESHOOTING RÁPIDO

### Puerto en uso

```bash
# Windows
netstat -ano | findstr :3000
taskkill /PID <PID> /F

# Mac/Linux
lsof -i :3000
kill -9 <PID>
```

### Dependencias corrupted

```bash
cd backend
rm -rf node_modules package-lock.json
npm install

cd ../frontend
rm -rf node_modules package-lock.json
npm install
```

### TypeScript errors

```bash
cd backend
npm run check

cd ../frontend
npm run check
```

### Clear cache

```bash
# Backend
rm -rf backend/dist/
rm -rf backend/.tsbuildinfo

# Frontend
rm -rf frontend/dist/
rm -rf frontend/.tsbuildinfo
```

---

## 📊 SCRIPTS DISPONIBLES

### Backend

| Script | Descripción |
|--------|------------|
| `npm run dev` | Servidor en desarrollo (port 3000) |
| `npm run build` | Compilar TypeScript |
| `npm start` | Ejecutar versión compilada |
| `npm run test` | Ejecutar todos los tests |
| `npm run test:watch` | Tests en watch mode |
| `npm run test:coverage` | Ver cobertura |
| `npm run lint` | Verificar código |
| `npm run lint:fix` | Arreglar automáticamente |
| `npm run check` | Verificar tipos TypeScript |

### Frontend

| Script | Descripción |
|--------|------------|
| `npm run dev` | Dev server (port 5173) con HMR |
| `npm run build` | Build para producción |
| `npm run preview` | Preview de build |
| `npm run lint` | Verificar código |
| `npm run lint:fix` | Arreglar automáticamente |
| `npm run check` | Verificar tipos TypeScript |

---

## 🎨 ATAJOS VS CODE

### Abrir Terminal Integrada
```
Ctrl + Backtick
```

### Abrir Múltiples Terminales
```
Ctrl + Backtick (nueva)
Ctrl + Shift + Backtick (dividida)
```

### Ejecutar Task
```
Ctrl + Shift + B
```

---

## 🧠 ANATOMÍA RÁPIDA

### Backend - Flujo de Request

```
HTTP Request (e.g., POST /api/games/:id/move)
    ↓
gameRoutes.ts (routing)
    ↓
GameController.ts (HTTP handler)
    ↓
MakeMoveUseCase.ts (orquestación)
    ↓
ChessRulesEngine.ts (validación)
    ↓
Game/Board.ts (modelo)
    ↓
GameRepositoryImpl.ts (persistencia)
    ↓
HTTP Response (JSON)
```

### Frontend - Flujo de Estado

```
User Interaction (click/drag)
    ↓
Square.tsx / BoardComponent.tsx (UI)
    ↓
useGame.ts (custom hook)
    ↓
gameService.ts (API call)
    ↓
api.ts (HTTP)
    ↓
API Response
    ↓
useGame.ts (actualiza estado)
    ↓
Components (re-render)
```

---

## 💾 PERSISTENCIA

### En Desarrollo
- Datos guardados en **memoria** (se pierden al reiniciar)
- Ver: `backend/src/infrastructure/repositories/GameRepositoryImpl.ts`

### En Producción
- Cambiar a **PostgreSQL** o **SQLite**
- Actualizar: `backend/src/infrastructure/database/Database.ts`

---

## 🔐 VARIABLES DE ENTORNO

### Backend

```env
# Puerto
PORT=3000

# Entorno
NODE_ENV=development|production

# AI
OLLAMA_URL=http://localhost:11434

# Database
DATABASE_URL=sqlite:./chess.db
```

### Frontend

```env
# API Backend
VITE_API_URL=http://localhost:3000
```

---

## 📚 RUTAS DE NAVEGACIÓN RÁPIDA

**Lógica de Ajedrez:**
```
backend/src/domain/services/ChessRulesEngine.ts
```

**Crear Partida:**
```
backend/src/application/usecases/CreateGameUseCase.ts
```

**Hacer Movimiento:**
```
backend/src/application/usecases/MakeMoveUseCase.ts
```

**Tablero UI:**
```
frontend/src/components/Board/BoardComponent.tsx
```

**Gestión Estado:**
```
frontend/src/hooks/useGame.ts
```

**Temas Visuales:**
```
frontend/src/hooks/useTheme.ts
```

**Tests:**
```
backend/tests/unit/ChessRulesEngine.test.ts
```

---

## 🌟 TIPS PRODUCTIVIDAD

### 1. Usar Split Screen

```
Terminal 1: cd backend && npm run dev
Terminal 2: cd frontend && npm run dev
Terminal 3: cd backend && npm run test:watch
Terminal 4: Editor + Browser
```

### 2. Usar Browser DevTools

```
F12 → Network: Ver requests al API
F12 → Console: Ver errores
F12 → React DevTools: Inspeccionar componentes
```

### 3. Usar Thunder Client / Postman

```
Importar requests pre-hechos:
- Create Game (POST)
- Make Move (POST)
- Analyze Position (POST)
```

### 4. Git Commits Frecuentes

```bash
git add .
git commit -m "feat: feature description"
git push
```

### 5. Auto-format al Guardar

VS Code `settings.json`:
```json
{
  "editor.formatOnSave": true,
  "editor.defaultFormatter": "esbenp.prettier-vscode"
}
```

---

## 🎓 NEXT STEPS

### Próximo (5 min)
```bash
npm install
npm run dev
# Abrir http://localhost:5173
```

### Explorar (20 min)
```
Leer: README.md
Jugar una partida
Ver: ARCHITECTURE.md
```

### Contribuir (1-2 horas)
```
Explorar: backend/src/domain/
Explorar: frontend/src/components/
Ejecutar: npm run test
Cambiar: alguna funcionalidad
```

### Scalear (1 semana)
```
Leer: SCALABILITY.md
Implementar: PostgreSQL
Implementar: WebSockets
Deployar: en servidor
```

---

## 📞 CONTACTO / AYUDA

**Problemas comunes:**
→ Ver: `QUICKSTART.md`

**Entender arquitectura:**
→ Ver: `ARCHITECTURE.md`

**Plan de crecimiento:**
→ Ver: `SCALABILITY.md`

**Dudas técnicas:**
→ Ver: `README.md`

---

## 🎯 RESUMEN VELOCIDAD

| Tarea | Tiempo |
|-------|--------|
| Setup completo | 5 min |
| Ejecutar dev | 2 min |
| Ver en navegador | 1 min |
| Jugar partida | 5 min |
| Ver tests pasar | 3 min |
| Entender arquitectura | 30 min |
| Contribuir feature | 1-2 horas |

**Total para estar 100% funcional: ~10 minutos**

---

**¡Listo para jugar? 🎮♟️**

```bash
cd backend && npm run dev
cd frontend && npm run dev
# → http://localhost:5173
```

**¡Que lo disfrutes!**
