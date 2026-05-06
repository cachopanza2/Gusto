# 🚀 Desplegar en Netlify

## Opción 1: Desplegar automáticamente (Recomendado)

### Paso 1: Conectar GitHub a Netlify
1. Ve a [netlify.com](https://netlify.com)
2. Haz clic en "Sign up" o "Log in"
3. Elige "GitHub" para conectar tu cuenta
4. Autoriza Netlify

### Paso 2: Crear nuevo sitio desde Git
1. En Netlify, haz clic en "New site from Git"
2. Selecciona "GitHub"
3. Busca `cachopanza2/Gusto`
4. Haz clic en "Deploy site"

**Automáticamente:**
- Netlify detectará la carpeta `Gusto` como carpeta de publicación
- Se actualizará cada vez que hagas push a GitHub
- Tendrás un dominio como: `https://tuapp.netlify.app`

---

## Opción 2: Desplegar manualmente

### Paso 1: Descargar archivos
1. Ve a [netlify.com/drop](https://app.netlify.com/drop)
2. O arrastra y suelta la carpeta `Gusto` directamente

### Paso 2: Sube la carpeta
- Arrastra la carpeta `/home/user/Gusto/Gusto` a Netlify Drop
- Espera a que se cargue

¡Listo! Tendrás una URL como:
```
https://random-name.netlify.app
```

---

## Opción 3: Usar CLI de Netlify

### Instalar
```bash
npm install -g netlify-cli
```

### Desplegar
```bash
cd /home/user/Gusto/Gusto
netlify deploy --prod
```

Sigue las instrucciones interactivas.

---

## ✨ Después de desplegar

Tu aplicación estará en línea en:
```
https://tu-dominio.netlify.app
```

- Comparte el link con cualquiera
- Funciona desde cualquier dispositivo
- Se actualiza automáticamente con cada push a GitHub (opción 1)

---

## 📝 Configuración de Netlify

El archivo `netlify.toml` ya está configurado para:
- Servir archivos desde la carpeta `Gusto`
- Redirigir todas las rutas a `index.html` (SPA)
- Funcionar correctamente con React

---

## 🎯 Recomendación

**Opción 1 es la mejor** porque:
- Se actualiza automáticamente
- Profesional y escalable
- Gratis para sitios estáticos
- No necesitas hacer nada cada vez que cambies código

---

¿Necesitas ayuda con algún paso? 🚀
