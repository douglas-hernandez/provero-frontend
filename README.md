# Provero Frontend

Aplicación frontend para proveedores de servicios (electricistas, fontaneros, etc.) con seguimiento de clientes mediante enlaces únicos de acceso de 24 horas.

## Stack

- React + TypeScript
- Tailwind CSS
- UI con Atomic Design
- Lógica de negocio con enfoque de Clean Architecture

## Comandos

```bash
npm install
npm run dev
npm run lint
npm run build
```

## Flujo principal

- **Proveedor**: registra clientes, agrega seguimientos y genera enlaces únicos que expiran en 24 horas.
- **Cliente**: accede sin cuenta usando `?access=<token>` y puede enviar actualizaciones al proveedor.
