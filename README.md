# Ajedrez Full-Stack (Arquitectura Hexagonal)

Bienvenido al proyecto de Ajedrez Full-Stack. Esta aplicación está diseñada con una sólida **Arquitectura Hexagonal**, separando las reglas del dominio de la infraestructura y el framework web. Además, integra capacidades avanzadas como UI/UX moderna y conexión a un modelo de IA local (Ollama) para análisis de partidas.

## Stack Tecnológico
- **Backend:** Node.js, TypeScript, Express.js.
- **Frontend:** React.js, Vite, Tailwind CSS, Zustand.
- **Testing:** Vitest / Jest.
- **IA:** Integración con Ollama local.

## Requisitos Previos
- Node.js v18+
- npm o yarn
- [Ollama](https://ollama.ai/) instalado localmente con el modelo `llama3` o `mistral` descargado (ej. `ollama run llama3`).

## Estructura del Proyecto

El proyecto sigue un patrón hexagonal estricto:
- `backend/src/domain/`: Lógica pura de ajedrez (Reglas, Entidades, Puertos). Sin dependencias externas.
- `backend/src/application/`: Casos de uso (Realizar movimiento, Analizar partida). Orquesta el flujo de datos.
- `backend/src/infrastructure/`: Adaptadores concretos (Controladores REST, Cliente de Ollama, Base de datos en memoria).
- `frontend/src/`: Cliente React con diseño premium y responsivo.

## Instrucciones de Instalación y Ejecución

### 1. Clonar el repositorio
```bash
git clone <url-repo>
cd Ajedrez
```

### 2. Ejecutar el Backend
```bash
cd backend
npm install
npm run dev
```

### 3. Ejecutar el Frontend
Abre otra terminal:
```bash
cd frontend
npm install
npm run dev
```

### 4. Configurar Ollama (Opcional pero recomendado para el analista)
Asegúrate de que Ollama esté corriendo en `http://localhost:11434`.
```bash
ollama run llama3
```

## Patrones Implementados
- **Arquitectura Hexagonal:** Entidades agnósticas a la red o base de datos.
- **Inyección de Dependencias:** Los casos de uso reciben puertos (Interfaces) para evitar el acoplamiento con la DB o API externa.
- **Value Objects:** Posiciones y Notación (FEN/PGN) se tratan como Value Objects inmutables.

## Escalabilidad Futura (Matchmaking)
Para escalar este sistema y permitir partidas online masivas:
1. Reemplazar `InMemoryGameRepository` por un adaptador de Redis para estados rápidos y PostgreSQL para historial de partidas.
2. Implementar un servidor de WebSockets (ej. `Socket.io`) en la capa de infraestructura que mapee los eventos a los casos de uso (`MakeMoveUseCase`).
3. Añadir una cola de emparejamiento (Matchmaking Queue) en Redis usando un patrón productor-consumidor.
