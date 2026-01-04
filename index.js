import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { z } from "zod";
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';
import { dirname } from 'path';

// Get current directory for ES modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
// Load environment variables from .env file
dotenv.config({ path: path.join(__dirname, '.env') });

const server = new McpServer({
  name: "Weather Prediction",
  version: "1.0.0",
});

async function getWeatherInfo(city) {
  const url=`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${process.env.API_KEY}&units=metric`;
  console.log(url);
  const response = await fetch(url);
  
  const data = await response.json();
  return data;
}


server.tool(
  "get_weather",
  "Get weather information for a specific city",
  {
    city: z.string().describe("The name of the city"),
  },
  async ({ city }) => {
    return {
      content: [
        {
          type: 'text',
          text: JSON.stringify(await getWeatherInfo(city)),
        }
      ]
    };
  }
);

async function main() {
 
  const transport = new StdioServerTransport();
  await server.connect(transport);
}

main();
