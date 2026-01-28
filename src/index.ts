import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { z } from "zod";
// Create server instance
const server = new McpServer({
    name: "Pronostico del Tiempo",
    version: "1.0.0",
});

server.registerTool(
    "dame-el-tiempo",
    {
        description: "El tiempo en una ubicacion dada",
        inputSchema: {
            city: z.string().describe("Nombre de la ciudad para la cual se desea obtener el pronóstico del tiempo"),
        }
    },
    async ({ city }) => {

        const geocodedCity = await fetch('https://geocoding-api.open-meteo.com/v1/search?name=Valencia&count=10&language=en&format=json');
        const geocodedCityJson = await geocodedCity.json();

        const wheatherResponse = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${geocodedCityJson.results[0].latitude}&longitude=${geocodedCityJson.results[0].longitude}&current=temperature_2m,wind_speed_10m&hourly=temperature_2m,relative_humidity_2m,wind_speed_10m`);
        const wheatherResponseJson = await wheatherResponse.json();

        return {
            content: [
                {
                    type: "text",
                    text: JSON.stringify(wheatherResponseJson, null, 2),
                },
            ],
        };
    },
);

async function main() {
    const transport = new StdioServerTransport();
    await server.connect(transport);
    console.error("Weather MCP Server running on stdio");
}

main().catch((error) => {
    console.error("Fatal error in main():", error);
    process.exit(1);
});