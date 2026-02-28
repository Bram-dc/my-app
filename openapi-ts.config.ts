
import { defaultPlugins, defineConfig } from '@hey-api/openapi-ts';

export default defineConfig({
  input: 'https://petstore3.swagger.io/api/v3/openapi.json',
  output: 'src/client',
  plugins: [
    		...defaultPlugins,
		{
			name: '@hey-api/client-fetch',
			exportFromIndex: true,
			runtimeConfigPath: '../config',
		},
  ],
});