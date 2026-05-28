veterinaria-poo/
│
├── backend/
│   ├── pocketbase/
│   │   ├── pb_data/              # Datos de PocketBase (auto-generado)
│   │   └── pocketbase.exe        # Ejecutable de PocketBase
│   │
│   └── config/
│       └── pb_config.py          # Configuración de conexión a PocketBase
│
├── src/
│   ├── models/
│   │   ├── __init__.py
│   │   ├── Persona.py            # Clase base
│   │   ├── Dueno.py              # Hereda de Persona
│   │   ├── Veterinario.py        # Hereda de Persona
│   │   ├── Animal.py             # Clase base abstracta
│   │   ├── Perro.py              # Hereda de Animal
│   │   ├── Gato.py               # Hereda de Animal
│   │   ├── Ave.py                # Hereda de Animal
│   │   ├── Exotico.py            # Hereda de Animal
│   │   ├── Cita.py               # Clase independiente
│   │   └── Veterinaria.py        # Clase contenedora principal
│   │
│   ├── services/
│   │   ├── __init__.py
│   │   ├── api_service.py        # Interacción con PocketBase API
│   │   └── validaciones.py       # Funciones de validación
│   │
│   └── utils/
│       ├── __init__.py
│       └── helpers.py            # Funciones auxiliares (continuar, etc.)
│
├── main.py                        # Punto de entrada del programa
├── requirements.txt               # Dependencias Python
├── .env                          # Variables de entorno
├── .gitignore
└── README.md