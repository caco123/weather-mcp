# Apuntes
Este ejemplo lo sacamos del siguiente enlace: https://modelcontextprotocol.io/docs/develop/build-server y lo ajustamos en base al siguiente video https://youtu.be/wnHczxwukYY?si=OAPtwwUadR6rjguE del canal de https://www.youtube.com/@midudev

## Ejemplo de código
Una vez que tengamos el servidor corriendo tenemos que editar el siguiente correr el siguiente archivo para adicionar nuestro servidor si tenemos claude 

```bash
code $env:AppData\Claude\claude_desktop_config.json
```
Con esta configuración
```json
{
    "mcpServers": {
        "tiempo": {
            "command": "npx",
            "args": [
                "-y",
                "tsx",
                "C:\\RUTA\\ABSOLUTA\\CARPETA\\PROYECTO\\src\\index.ts"
            ]
        }
    }
}
```

Y luego para adicionarlo a VsCode
```bash
code $env:AppData\Code\User\mcp.json
```
con esta configuración
```json
{
    "servers": {
        "tiempo": {
            "command": "npx",
            "args": [
                "-y",
                "tsx",
                "C:\\RUTA\\ABSOLUTA\\CARPETA\\PROYECTO\\src\\index.ts"
            ]
        }
	}
}
```