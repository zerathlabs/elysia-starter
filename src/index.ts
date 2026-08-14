import { app } from "./app.js";
import { env } from "./env.js";
import { Logger } from "./utils/logger/index.js";
import { getLocalIpAddress } from "./utils/network.js";

app.listen(env.PORT, () => {
  const localIp = getLocalIpAddress();
  Logger.info(`🚀 Server running on http://localhost:${env.PORT}`);
  Logger.info(`🌐 Local Network: http://${localIp}:${env.PORT}`);
  Logger.info(`📖 Swagger Docs: http://localhost:${env.PORT}/swagger`);
});
