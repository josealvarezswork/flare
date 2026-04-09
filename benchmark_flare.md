# Documento de Estrategia y Benchmark: Flare

**Visión:** El primer "segundo cerebro" móvil y proactivo para creadores de contenido, basado en grafos de conocimiento e IA vectorial.

## 1. Análisis Competitivo (El Mercado Actual)

El mercado actual está fragmentado en tres categorías distintas. Flare se sitúa en la intersección de todas ellas, cubriendo las carencias específicas de cada sector.

### A. Herramientas de Descubrimiento de Tendencias (Macro)

* **Exploding Topics / Glimpse**
  * **Enfoque:** B2B, Startups, Inversores.
  * **Problema para creadores:** Muestran tendencias genéricas a nivel macro (ej. "AI Agents" o suplementos). Son paneles web pesados que requieren búsqueda activa. No se adaptan al "nicho" específico de un YouTuber.

* **Google Trends / AnswerThePublic**
  * **Enfoque:** Analistas SEO, Marketers.
  * **Problema para creadores:** Son herramientas 100% reactivas. El usuario debe saber qué palabra buscar para ver su gráfica. No alertan proactivamente sobre temas emergentes desconocidos.

### B. Herramientas para Creadores de Contenido (Micro)

* **1of10 (Outlier Video Finder)**
  * **Enfoque:** YouTubers buscando ideas ganadoras ("Outliers").
  * **Problema para creadores:** Limitado exclusivamente a YouTube. Es un dashboard web tradicional (feed lineal). Ignora plataformas donde nacen las ideas antes de llegar a YouTube (Reddit, TikTok, X).

### C. Gestores de Conocimiento y Grafos (PKM)

* **Obsidian / Roam Research / Mem.ai**
  * **Enfoque:** Productividad personal, toma de notas en red.
  * **Problema para creadores:** Son "lienzos en blanco". El usuario debe introducir la información manualmente para que el grafo crezca. No tienen conexión a internet para hacer scraping autónomo.

## 2. La Ventaja Injusta de Flare (Unfair Advantage)

Flare se diferencia por la combinación de tres elementos técnicos y de UX que no existen juntos en el mercado actual:

1. **Ingesta y Perfilado Vectorial ("Brain"):** En lugar de que el usuario seleccione categorías de un menú estático, el usuario alimenta a Flare con URLs (sus youtubers favoritos, blogs de referencia). La IA vectoriza estos referentes y crea una huella digital matemática del gusto del creador.
2. **Visualización en Grafo ("Synapse"):** Sustituimos el clásico y aburrido "feed de lista" por un mapa de nodos. Los creadores pueden ver visualmente cómo un nicho (ej. UI Design) se cruza con una tendencia de software (ej. Cursor AI), facilitando la ideación de ángulos únicos para sus videos.
3. **Proactividad Móvil ("Signals"):** Todo el procesamiento pesado ocurre en el servidor. La app móvil es ligera y está diseñada para notificar (Push) de forma proactiva solo cuando hay un "Match > 85%" entre una tendencia emergente en internet y el perfil vectorial del creador.

## 3. Matriz de Posicionamiento

| Característica | **Flare** | 1of10 | Exploding Topics | Obsidian | 
| :--- | :---: | :---: | :---: | :---: | 
| **Alertas Móviles Proactivas** | ✅ | ❌ | ❌ | ❌ | 
| **Multiplataforma (X, Reddit, YT)** | ✅ | ❌ | ✅ | ❌ | 
| **Aprende de URLs del usuario** | ✅ | ❌ | ❌ | ❌ | 
| **Interfaz de Grafo (Nodos)** | ✅ | ❌ | ❌ | ✅ | 
| **Análisis de Semántica con IA** | ✅ | ❌ | ❌ | ⚠️ | 

## 4. Propuesta de Modelo de Negocio (SaaS)

Dada la naturaleza de los costos de IA (OpenAI API / Vectorización) y servidores de scraping, se sugiere un modelo **Freemium limitado + Suscripción Pro** (Aprox. $15 - $20 / mes).

## 5. Ecosistema de APIs y Herramientas de Scraping (Implementación Técnica Backend)

Para alimentar el "Brain" y evaluar las tendencias del "Radar", el backend de Flare (Python + FastAPI) necesitará combinar APIs oficiales con soluciones de web scraping gestionadas.

* **YouTube:** YouTube Data API v3 + `youtube-transcript-api` (para extraer transcripciones y vectorizarlas).
* **Reddit:** Reddit API / PRAW (para raspar subreddits de nicho evaluando el "momentum").
* **X (Twitter) & TikTok:** Apify o Bright Data (Proxies en la nube para evadir bloqueos).
* **Agregadores de Tendencias (Descubrimiento rápido):** Hacker News API (Firebase), Product Hunt GraphQL API.
* **Validación:** `pytrends` (Google Trends en Python) para confirmar volumen de búsqueda global.

## 6. Arquitectura Frontend (Desarrollo Multiplataforma sin Mac)

Dado que el desarrollo principal se hará desde **VS Code en un entorno no-Mac (Windows/Linux)**, la arquitectura de la aplicación móvil se construirá utilizando tecnologías multiplataforma.

### A. Stack Tecnológico Elegido
* **Framework Core:** React Native (Framework basado en React para crear apps nativas).
* **Herramientas de Build & Testing:** **Expo** (Crítico: Permite probar la app en un iPhone físico usando la app *Expo Go* y compilar para iOS en la nube vía EAS, eliminando la necesidad de tener macOS o Xcode).
* **Estilos (UI):** NativeWind (Permite usar clases de TailwindCSS en React Native, facilitando la migración del prototipo web).
* **Navegación:** Expo Router (Enrutamiento basado en archivos, estándar moderno en Expo).

### B. Estructura de Proyecto en VS Code (Expo Router)
La estructura seguirá el patrón moderno de Expo Router:

1. **`app/` (Rutas y Vistas Principales):**
   * `_layout.tsx` (Configuración de la navegación y el *Bottom Tab Bar*).
   * `(tabs)/` (Vistas principales de la app).
     * `index.tsx` (Radar/Synapse).
     * `signals.tsx` (Lista de Alertas y Predicciones).
     * `brain.tsx` (Entrenamiento de IA / Referentes).
     * `profile.tsx` (Ajustes de cuenta).
   * `signal/[id].tsx` (Vista de detalle dinámica del "Actionability").

2. **`components/` (Componentes Reutilizables):**
   * `NodeGraph.tsx` (Implementación visual del mapa de nodos, posiblemente usando `react-native-svg` o `react-native-skia` para rendimiento gráfico).
   * `SignalCard.tsx`, `SegmentedControl.tsx`.

3. **`services/` (Conexión con FastAPI):**
   * `api.ts` (Configuración de Axios o Fetch para hablar con el backend en Python).
   * `auth.ts` (Gestión de tokens JWT usando `expo-secure-store` para el Keychain).

4. **`store/` o `context/` (Gestión de Estado):**
   * Uso de Zustand o Context API para manejar el estado global (como la sesión del usuario o los referentes activos) de manera ligera.