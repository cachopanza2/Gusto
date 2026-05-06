# 🚀 RADAR ASU - Guía de Ejecución

## ¿Qué es RADAR ASU?

Una aplicación web para descubrir los mejores planes en Asunción. Búsqueda, filtros y detalles completos de 14 planes diferentes.

## 📱 Opción 1: Abrir directamente (Sin servidor)

### La forma más simple:
1. Abre el archivo `index.html` directamente en tu navegador
2. ¡Listo! La app funciona sin necesidad de internet

**Limitación:** Solo funciona en tu computadora local

---

## 🌐 Opción 2: Servidor Local (Para acceder desde otros dispositivos)

### Con Python 3 (Recomendado - más fácil)

```bash
cd /home/user/Gusto/Gusto
python3 server.py
```

Luego abre: **http://localhost:3000**

### Con Node.js

```bash
cd /home/user/Gusto/Gusto
node server.js
```

Luego abre: **http://localhost:3000**

---

## 📱 Acceder desde tu teléfono

1. Ejecuta el servidor en tu computadora (Python o Node)
2. Abre una terminal y busca tu IP local:
   - **Windows:** `ipconfig` (busca "IPv4 Address")
   - **Mac/Linux:** `ifconfig` o `ip addr` (busca 192.168.x.x)
3. En tu teléfono, abre el navegador y ve a: `http://TU_IP:3000`

**Ejemplo:** Si tu IP es 192.168.1.100, ve a:
```
http://192.168.1.100:3000
```

---

## ✨ Funcionalidades

- 🔍 **Búsqueda en tiempo real** - Busca por título, venue o barrio
- 🏷️ **Filtros por categoría** - 7 categorías diferentes
- 📍 **Detalles de planes** - Ocupación, precio, hora, descripción
- 💾 **Datos completos** - 14 planes con información real
- 📱 **Responsive** - Funciona en desktop y móvil

---

## 📊 Datos Incluidos

14 planes con información completa:
- Sacramento Brewing Co. (After Office)
- Bolsi (Jazz Acústico)
- Tierra Colorada (Cena)
- Kilkenny (Electrónica)
- Y 10 planes más...

---

## 🔧 Solucionar problemas

### Puerto 3000 en uso
Si el puerto 3000 está en uso, edita `server.py` o `server.js` y cambia:
```
PORT = 3001  # o cualquier otro puerto libre
```

### Permiso denegado
En Mac/Linux, dale permisos:
```bash
chmod +x server.py
chmod +x server.js
```

### No funciona la búsqueda
Recarga la página (F5 o Cmd+R)

---

## 📖 Estructura

```
Gusto/
├── index.html          (App completa, lista para usar)
├── server.py           (Servidor Python)
├── server.js           (Servidor Node.js)
└── README.md           (Este archivo)
```

---

## 🎨 Características de la Interfaz

- **Header** con búsqueda y logo RADAR
- **Filtros** por categoría
- **Cards** con información de planes
- **Modal** de detalles con ocupación, precio, etc.
- **Animaciones** suaves y transiciones
- **Diseño** responsive y moderno

---

¡Disfruta explorando los mejores planes de Asunción! 🎉
