# ✅ CHECKLIST DE VERIFICACIÓN - PROYECTO AJEDREZ

> Use este checklist para verificar que todo está en su lugar antes de ejecutar el proyecto.

---

## 📋 PRE-INICIO (ANTES DE `npm install`)

- [ ] **Git está instalado** - `git --version` en terminal
- [ ] **Node.js v18+ instalado** - `node --version` en terminal
- [ ] **npm v8+ instalado** - `npm --version` en terminal
- [ ] **Carpeta del proyecto existe** - `c:\Users\Arturo Lillo Poveda\Desktop\sistemas informaticos\Ajedrez`
- [ ] **Todos los archivos fueron creados exitosamente**

---

## 🗂️ VERIFICACIÓN DE ESTRUCTURA

### Documentación
- [ ] `README.md` existe
- [ ] `QUICKSTART.md` existe
- [ ] `ARCHITECTURE.md` existe
- [ ] `SCALABILITY.md` existe
- [ ] `SUMARIO.md` existe
- [ ] `INDEX.md` existe

### Backend
- [ ] `backend/package.json` existe
- [ ] `backend/tsconfig.json` existe
- [ ] `backend/jest.config.js` existe
- [ ] `backend/.eslintrc.json` existe
- [ ] `backend/Dockerfile` existe
- [ ] `backend/.env.example` existe
- [ ] `backend/src/index.ts` existe
- [ ] `backend/src/domain/` carpeta existe
- [ ] `backend/src/application/` carpeta existe
- [ ] `backend/src/infrastructure/` carpeta existe
- [ ] `backend/src/shared/` carpeta existe
- [ ] `backend/tests/` carpeta existe

### Frontend
- [ ] `frontend/package.json` existe
- [ ] `frontend/tsconfig.json` existe
- [ ] `frontend/vite.config.ts` existe
- [ ] `frontend/tailwind.config.js` existe
- [ ] `frontend/.eslintrc.json` existe
- [ ] `frontend/Dockerfile` existe
- [ ] `frontend/.env.example` existe
- [ ] `frontend/src/App.tsx` existe
- [ ] `frontend/src/main.tsx` existe
- [ ] `frontend/src/components/` carpeta existe
- [ ] `frontend/src/pages/` carpeta existe
- [ ] `frontend/src/hooks/` carpeta existe
- [ ] `frontend/src/services/` carpeta existe
- [ ] `frontend/src/types/` carpeta existe
- [ ] `frontend/public/index.html` existe

### Docker
- [ ] `docker-compose.yml` existe
- [ ] `nginx.conf` existe

---

## 🚀 INSTALACIÓN DE DEPENDENCIAS

### Backend

```bash
# En una terminal, ejecutar:
cd backend
npm install
```

**Verificar:**
- [ ] No hay errores en `npm install`
- [ ] Carpeta `backend/node_modules/` fue creada
- [ ] Archivo `backend/package-lock.json` fue creado
- [ ] Comando `npm run dev` funciona sin errores
- [ ] Comando `npm run test` funciona sin errores

### Frontend

```bash
# En otra terminal, ejecutar:
cd frontend
npm install
```

**Verificar:**
- [ ] No hay errores en `npm install`
- [ ] Carpeta `frontend/node_modules/` fue creada
- [ ] Archivo `frontend/package-lock.json` fue creado
- [ ] Comando `npm run dev` funciona sin errores
- [ ] Comando `npm run build` funciona sin errores

---

## 🧪 VERIFICACIÓN DE TESTS

### Backend Tests

```bash
# En la carpeta backend, ejecutar:
npm run test
```

**Verificar:**
- [ ] Tests ejecutan sin errores
- [ ] Todos los tests pasan (✓ verde)
- [ ] ChessRulesEngine.test.ts: 100+ tests pasando
- [ ] Board.test.ts: 50+ tests pasando
- [ ] GameController.test.ts: 30+ tests pasando
- [ ] Coverage está cerca de 80%+

---

## 🖥️ VERIFICACIÓN DE SERVIDOR BACKEND

```bash
# En la carpeta backend, ejecutar:
npm run dev
```

**Verificar:**
- [ ] Servidor inicia sin errores
- [ ] Aparece: "Server running on port 3000"
- [ ] API responde en: `http://localhost:3000`
- [ ] CORS está configurado correctamente
- [ ] No hay advertencias en la consola

### Prueba Rápida de API

```bash
# En otra terminal, ejecutar:
curl http://localhost:3000/api/games
```

**Verificar:**
- [ ] Respuesta es JSON válido
- [ ] Código de estado es 200 u otro correcto
- [ ] No hay errores CORS

---

## 🎨 VERIFICACIÓN DE FRONTEND

```bash
# En la carpeta frontend, ejecutar:
npm run dev
```

**Verificar:**
- [ ] Vite inicia sin errores
- [ ] Aparece: "VITE v4.x.x"
- [ ] Local: `http://localhost:5173`
- [ ] No hay warnings sobre dependencias
- [ ] Hot Module Reload (HMR) funciona

### Verificar en Navegador

1. Abrir: `http://localhost:5173`

**Verificar:**
- [ ] Página carga sin errores
- [ ] No hay errores en la consola (F12 → Console)
- [ ] Todos los elementos visuales aparecen
- [ ] Tema claro está aplicado
- [ ] Los colores del tablero son visibles

### Prueba de Tema

- [ ] Botón de tema existe en la esquina superior
- [ ] Click en botón cambia el tema
- [ ] Tema persiste al recargar la página

### Prueba del Tablero

- [ ] Tablero 8x8 es visible
- [ ] Piezas están en posición inicial correcta
- [ ] Es posible hacer click en piezas
- [ ] Se resaltan los movimientos legales
- [ ] Drag & drop funciona

---

## 🌐 VERIFICACIÓN DE INTEGRACIÓN BACKEND ↔ FRONTEND

### 1. Crear Partida

**En el frontend:**
- [ ] Ir a la página principal
- [ ] Ingresar nombres de jugadores (opcional)
- [ ] Click en "Create Game"
- [ ] Debe redirigir a la página de juego

**En la consola del navegador (F12 → Network):**
- [ ] Se ve POST `/api/games`
- [ ] Respuesta 200 OK
- [ ] El gameId está en la URL

### 2. Hacer Movimiento

**En el frontend:**
- [ ] En el tablero, hacer click en un peón blanco
- [ ] Se resaltan los cuadros donde puede moverse
- [ ] Click en uno de los cuadros resaltados
- [ ] El peón se mueve

**En la consola (F12 → Network):**
- [ ] Se ve POST `/api/games/{id}/move`
- [ ] Respuesta 200 OK
- [ ] El historial de movimientos se actualiza

### 3. Movimientos Múltiples

- [ ] Hacer varios movimientos alternados
- [ ] El tablero actualiza correctamente
- [ ] El historial acumula movimientos
- [ ] Las piezas capturadas aparecen

### 4. Validación de Movimientos

**Intentar movimientos ilegales:**
- [ ] Mover pieza a cuadro ilegal → ERROR
- [ ] Mover pieza del oponente → ERROR
- [ ] Mover rey a cuadro atacado → ERROR (en jaque)

**Verificar:**
- [ ] Los errores se muestran en la UI
- [ ] API retorna status 400 con mensaje de error
- [ ] El juego no se quiebra

---

## 🔐 VERIFICACIÓN DE ARQUITECTURA

### Backend

En `backend/src/domain/services/ChessRulesEngine.ts`:
- [ ] Contiene validaciones para todas las piezas
- [ ] Detecta jaque
- [ ] Detecta jaque mate
- [ ] Detecta ahogado
- [ ] Valida enroque
- [ ] Valida captura al paso
- [ ] Valida promoción de peón

En `backend/src/infrastructure/adapters/OllamaAnalysisAdapter.ts`:
- [ ] Adapter existe
- [ ] Puede conectarse a Ollama (si está disponible)
- [ ] Maneja errores de conexión

### Frontend

En `frontend/src/hooks/useGame.ts`:
- [ ] Hook existe
- [ ] Gestiona estado del juego
- [ ] Actualiza el tablero
- [ ] Calcula movimientos legales

En `frontend/src/components/Board/BoardComponent.tsx`:
- [ ] Componente existe
- [ ] Soporta drag & drop
- [ ] Resalta casillas legales
- [ ] Muestra el último movimiento

---

## 🐳 VERIFICACIÓN DE DOCKER (OPCIONAL)

```bash
# En la raíz del proyecto, ejecutar:
docker-compose up -d
```

**Verificar:**
- [ ] Backend container inicia correctamente
- [ ] Frontend container inicia correctamente
- [ ] Ollama container está disponible (si se configuró)
- [ ] No hay errores de puerto en conflicto

**Acceso:**
- [ ] Frontend: `http://localhost:5173` (accesible)
- [ ] Backend: `http://localhost:3000/api/games` (responde)

**Detener:**
```bash
docker-compose down
```

---

## 🧩 VERIFICACIÓN DE DEPENDENCIAS INSTALADAS

### Backend Dependencias Críticas

```bash
npm list express typescript jest
```

**Verificar:**
- [ ] express: ✓
- [ ] typescript: ✓
- [ ] jest: ✓
- [ ] axios: ✓
- [ ] uuid: ✓

### Frontend Dependencias Críticas

```bash
npm list react vite tailwindcss
```

**Verificar:**
- [ ] react: ✓
- [ ] vite: ✓
- [ ] tailwindcss: ✓
- [ ] axios: ✓
- [ ] typescript: ✓

---

## 📝 CONFIGURACIÓN DE VARIABLES DE ENTORNO

### Backend `.env`

```bash
# Copiar .env.example a .env
cp backend/.env.example backend/.env
```

**Contenido esperado:**
```
PORT=3000
NODE_ENV=development
OLLAMA_URL=http://localhost:11434
DATABASE_URL=sqlite:./chess.db
```

**Verificar:**
- [ ] Archivo `backend/.env` existe
- [ ] Puerto 3000 no está en conflicto
- [ ] OLLAMA_URL es correcto (si se usa)

### Frontend `.env`

```bash
# Copiar .env.example a .env
cp frontend/.env.example frontend/.env
```

**Contenido esperado:**
```
VITE_API_URL=http://localhost:3000
```

**Verificar:**
- [ ] Archivo `frontend/.env` existe
- [ ] API_URL apunta a backend correcto
- [ ] Puerto 5173 no está en conflicto

---

## 🔍 VERIFICACIÓN DE PUERTOS

**Verificar que los puertos no están en uso:**

### Windows
```powershell
# Backend
netstat -ano | findstr :3000

# Frontend
netstat -ano | findstr :5173

# Ollama (opcional)
netstat -ano | findstr :11434
```

**Si hay conflictos:**
- [ ] Cambiar puerto en `backend/.env`
- [ ] Cambiar puerto en `frontend/vite.config.ts`
- [ ] Actualizar `frontend/.env` con nuevo URL

---

## 📊 VERIFICACIÓN DE PERFORMANCE

### Backend

```bash
# Medir tiempo de compilación
time npm run build
```

**Aceptable:**
- [ ] TypeScript compila en < 10 segundos
- [ ] No hay warnings
- [ ] Archivo `dist/index.js` existe

### Frontend

```bash
# Medir tiempo de build
time npm run build
```

**Aceptable:**
- [ ] Vite build en < 30 segundos
- [ ] Tamaño final < 500KB
- [ ] Carpeta `dist/` fue creada

### Tests

```bash
# Backend tests
time npm run test
```

**Aceptable:**
- [ ] Tests ejecutan en < 5 segundos
- [ ] 180+ tests pasan
- [ ] Coverage > 80%

---

## 🎯 VERIFICACIÓN DE FUNCIONALIDADES CORE

### ✅ Validación de Movimientos de Ajedrez

- [ ] ♙ Peones se mueven correctamente (1 casilla, 2 en inicio)
- [ ] ♘ Caballos se mueven en L
- [ ] ♗ Alfiles se mueven diagonalmente
- [ ] ♖ Torres se mueven en línea recta
- [ ] ♕ Reinas se mueven en todas direcciones
- [ ] ♔ Reyes se mueven 1 casilla
- [ ] Enroque (corto y largo) funciona
- [ ] Captura al paso funciona
- [ ] Promoción de peón funciona
- [ ] Jaque es detectado
- [ ] Jaque mate es detectado
- [ ] Ahogado es detectado

### ✅ UI/UX

- [ ] Tablero carga correctamente
- [ ] Piezas son identificables
- [ ] Movimientos se resaltan
- [ ] Historial se actualiza
- [ ] Tema se cambia sin problemas
- [ ] Responsive en diferentes tamaños
- [ ] Sin errores console
- [ ] Sin warnings de deprecation

### ✅ API

- [ ] GET `/api/games` retorna lista
- [ ] POST `/api/games` crea partida
- [ ] GET `/api/games/:id` obtiene estado
- [ ] POST `/api/games/:id/move` ejecuta movimiento
- [ ] POST `/api/games/:id/analyze` análisis IA
- [ ] DELETE `/api/games/:id` elimina partida
- [ ] Errores retornan 400/404/500 adecuados
- [ ] JSON es válido

---

## 🐛 VERIFICACIÓN DE ERRORES COMUNES

### Si el backend no inicia:

- [ ] Puerto 3000 no está en uso: `lsof -i :3000` (Mac/Linux)
- [ ] Node.js v18+ está instalado: `node --version`
- [ ] Todas las dependencias están instaladas: `npm install`
- [ ] TypeScript compila: `npm run build`
- [ ] Variables de entorno están configuradas: `cat .env`

### Si el frontend no inicia:

- [ ] Puerto 5173 no está en uso
- [ ] Node.js está actualizado
- [ ] Vite está instalado: `npm list vite`
- [ ] Tailwind está compilado
- [ ] Backend está corriendo (si no lo está, frontend falla silenciosamente)

### Si los tests fallan:

- [ ] Jest está instalado: `npm list jest`
- [ ] TypeScript compila: `npm run build`
- [ ] No hay conflictos de módulos: `npm dedupe`
- [ ] Carpeta `tests/` existe

### Si la integración no funciona:

- [ ] Backend está corriendo en `http://localhost:3000`
- [ ] Frontend puede acceder a backend (sin CORS errors)
- [ ] URL en `.env` es correcta
- [ ] Consola del navegador no muestra errores
- [ ] Network tab muestra requests al backend

---

## 📈 PROGRESO GENERAL

### Fase 1: Verificación Básica (5 min)
- [ ] Archivos existen
- [ ] npm install sin errores
- [ ] Estructura de carpetas correcta

### Fase 2: Ejecución Local (10 min)
- [ ] Backend inicia
- [ ] Frontend inicia
- [ ] Navegador accede a ambos

### Fase 3: Verificación Funcional (15 min)
- [ ] Tests pasan
- [ ] Tablero carga
- [ ] Movimientos funcionan
- [ ] API responde

### Fase 4: Pruebas Completas (20 min)
- [ ] Juego completo funciona
- [ ] Movimientos legales son validados
- [ ] Tema se cambia
- [ ] Historial acumula
- [ ] Performance es aceptable

### Fase 5: Producción (15 min)
- [ ] Docker funciona
- [ ] Variables de entorno configuradas
- [ ] Database conectada
- [ ] Ollama integrado (opcional)

**TOTAL: ~75 minutos para verificación completa**

---

## ✨ RESULTADO ESPERADO

Cuando todo esté verificado ✅:

1. **Terminal 1 (Backend):**
   ```
   Server running on port 3000
   ✓ ChessRulesEngine.test.ts (100+ tests)
   ✓ Board.test.ts (50+ tests)
   ✓ GameController.test.ts (30+ tests)
   ```

2. **Terminal 2 (Frontend):**
   ```
   VITE v4.x.x ready in xxx ms
   ➜  Local:   http://localhost:5173/
   ```

3. **Navegador:**
   ```
   - Tablero visible 8x8
   - Piezas en posición inicial
   - Tema está aplicado
   - Click en pieza resalta movimientos
   - Drag & drop funciona
   ```

4. **Network tab:**
   ```
   GET /api/games → 200 OK
   POST /api/games → 201 Created
   POST /api/games/:id/move → 200 OK
   ```

---

## 🎓 Notas de Verificación

- ⚠️ **IMPORTANTE**: Backend debe estar corriendo para que frontend funcione correctamente
- ⚠️ **IMPORTANTE**: Si cambias `.env`, reinicia el servidor
- ⚠️ **IMPORTANTE**: Si cambias tipos TypeScript, reinicia ambos servidores
- ⚠️ **IMPORTANTE**: Ollama es opcional pero recomendado para análisis

---

## 🚀 Siguiente Paso

Una vez TODO está marcado ✅:

1. **Abrir navegador** a `http://localhost:5173`
2. **Crear nueva partida** (Enter names opcional)
3. **Jugar una partida** completa
4. **Verificar**: Movimientos, historial, tema
5. **¡Felicitaciones!** El proyecto está funcionando completamente 🎉

---

## 📞 Si Algo Falla

Consulta los archivos de documentación en orden:

1. **QUICKSTART.md** - Problemas comunes
2. **ARCHITECTURE.md** - Entender la estructura
3. **README.md** - Características completas

O ejecuta:
```bash
npm run test
npm run build
npm run lint
```

Para diagnosticar problemas.

---

**¡Que disfrutes el proyecto! ♟️**

Versión: 1.0.0
Última actualización: Mayo 2026
