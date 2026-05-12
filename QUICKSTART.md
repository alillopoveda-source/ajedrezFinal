# 🚀 GUÍA RÁPIDA DE INSTALACIÓN Y EJECUCIÓN

## 📋 Requisitos Previos

- Node.js 18+
- npm o yarn
- Docker y Docker Compose (opcional, para Ollama)
- Ollama (opcional, para análisis de posiciones)

---

## 🛠️ Instalación Rápida (Sin Docker)

### 1️⃣ Backend

```bash
cd backend

# Instalar dependencias
npm install

# Configurar variables de entorno
cp .env.example .env

# Ejecutar en desarrollo (con hot-reload)
npm run dev

# En otra terminal - ejecutar tests
npm run test
npm run test:coverage
```

**Backend estará disponible en:** `http://localhost:3000`

### 2️⃣ Frontend

```bash
cd frontend

# Instalar dependencias
npm install

# Configurar variables de entorno
cp .env.example .env

# Ejecutar en desarrollo
npm run dev

# En otra terminal - ejecutar tests
npm run test
```

**Frontend estará disponible en:** `http://localhost:5173`

### 3️⃣ Ollama (opcional, para análisis de IA)

```bash
# Descargar e instalar Ollama desde: https://ollama.ai

# Ejecutar Ollama
ollama serve

# En otra terminal, descargar modelo
ollama pull llama2
```

---

## 🐳 Con Docker Compose (Recomendado)

```bash
# Desde la raíz del proyecto
docker-compose up -d

# Ver logs
docker-compose logs -f backend
docker-compose logs -f ollama

# Detener
docker-compose down
```

**Acceso:**
- Frontend: http://localhost:5173
- Backend: http://localhost:3000
- Ollama: http://localhost:11434

---

## ✅ Verificar que todo funciona

```bash
# Health check del backend
curl http://localhost:3000/health

# Listar modelos en Ollama
curl http://localhost:11434/api/tags

# Crear nueva partida
curl -X POST http://localhost:3000/api/games \
  -H "Content-Type: application/json" \
  -d '{"whiteName":"Player1","blackName":"Player2"}'
```

---

## 📊 Estructura del Proyecto

```
ajedrez/
├── backend/                    # API REST (Express + TypeScript)
│   ├── src/
│   │   ├── domain/            # Lógica pura (sin deps externas)
│   │   ├── application/       # Casos de uso
│   │   ├── infrastructure/    # Frameworks, BD, HTTP
│   │   └── shared/            # Utilidades compartidas
│   ├── tests/                 # Tests unitarios e integración
│   └── package.json
│
├── frontend/                  # React + TypeScript + Vite
│   ├── src/
│   │   ├── components/        # Componentes React
│   │   ├── pages/             # Páginas
│   │   ├── services/          # Llamadas API
│   │   ├── hooks/             # Custom hooks
│   │   ├── types/             # Tipos TypeScript
│   │   └── styles/            # Estilos Tailwind
│   └── package.json
│
└── README.md                  # Este archivo
```

---

## 🎮 Usando la Aplicación

1. **Crear partida:**
   - Ir a http://localhost:5173
   - Ingresar nombres de jugadores
   - Clickear "Crear Nueva Partida"

2. **Jugando:**
   - Arrastrar piezas o hacer click para seleccionar movimientos legales
   - Los movimientos se validan automáticamente
   - Ver historial en el panel derecho

3. **Análisis con IA:**
   - Clickear "Analizar Posición"
   - La IA sugerirá el mejor movimiento
   - Ver evaluación y recomendación

4. **Cambiar Tema:**
   - Usar botones en encabezado (Clásico, Neón, Minimalista, Alto Contraste)
   - Toggle de modo oscuro (Luna/Sol)

---

## 🧪 Ejecutar Tests

### Backend

```bash
cd backend

# Tests unitarios
npm run test:unit

# Tests de integración
npm run test:integration

# Todos los tests con coverage
npm run test:coverage
```

### Frontend

```bash
cd frontend

# Ejecutar tests
npm run test

# Con interfaz visual
npm run test:ui

# Coverage
npm run test:coverage
```

---

## 🔧 Troubleshooting

### Backend no conecta con Ollama
- Verificar que Ollama esté corriendo: `ollama serve`
- Verificar puerto 11434: `curl http://localhost:11434/api/tags`
- Verificar variable de entorno `OLLAMA_URL` en `.env`

### Frontend no conecta con Backend
- Verificar que backend esté en puerto 3000
- Verificar CORS en backend `.env`: `CORS_ORIGIN=http://localhost:5173`
- Verificar `VITE_API_URL` en frontend `.env`

### SQLite no funciona
- Usar PostgreSQL configurando `DATABASE_URL`
- Ejemplo: `postgresql://user:pass@localhost:5432/chess`

### Modelo Ollama no encontrado
```bash
ollama pull llama2        # Descargar modelo
ollama list               # Listar modelos disponibles
```

---

## 📚 Documentación Técnica

- **Arquitectura Hexagonal:** Separación clara de capas (domain, application, infrastructure)
- **Domain-Driven Design:** Lógica de negocio independiente
- **SOLID Principles:** Código mantenible y escalable
- **TypeScript:** Type-safety en todo el proyecto
- **Testing:** Tests unitarios e integración

Ver [README.md](./README.md) para documentación completa.

---

## 🎯 Próximas Mejoras

- [ ] Sistema de matchmaking online
- [ ] Partidas en tiempo real con WebSockets
- [ ] Rating/Elo para jugadores
- [ ] Base de datos PostgreSQL
- [ ] Análisis de movimientos por IA más profundo
- [ ] Interfaz móvil mejorada
- [ ] Chat entre jugadores
- [ ] Descarga de partidas en PGN

---

## 📄 Licencia

MIT

---

## 💡 Soporte

Para reportar bugs o sugerir mejoras:
1. Abre un issue en GitHub
2. Describe el problema con detalles
3. Incluye pasos para reproducir

---

**Happy Chess! ♟️**
