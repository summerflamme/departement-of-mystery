import { defineConfig } from "vite";

export default defineConfig(({ mode }) => ({
    // Paths like the script src will be relative in the output index.html
    // Recommended when publishing on sites like itch.io
    base: "./",
    server: {
        port: 3001,
    },
    build: {
        // Set to true if you want to allow anyone to read or debug the source code after publishing
        sourcemap: mode !== "production",
        rolldownOptions: {
            output: {
                codeSplitting: {
                    groups: [
                        {
                            name: "kaplay",
                            test: /node_modules[\\/]kaplay/,
                        },
                    ],
                },
            },
        },
    },
    plugins: [
    ],
}));