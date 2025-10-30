
module.exports = function (config) {
  config.set({
    frameworks: ["jasmine"],

    files: [
      "src/tests/**/*.spec.js", // 🔥 Todos los test de tu carpeta /src/tests/
    ],

    preprocessors: {
      "src/tests/**/*.spec.js": ["webpack", "babel"],
    },

    webpack: {
      mode: "development",
      module: {
        rules: [
          {
            test: /\.jsx?$/,
            exclude: /node_modules/,
            use: {
              loader: "babel-loader",
              options: {
                presets: [
                  ["@babel/preset-env", { targets: { chrome: "100" } }],
                  ["@babel/preset-react", { runtime: "automatic" }],
                ],
              },
            },
          },
        ],
      },
    },

    reporters: ["spec"], // Salida legible en consola
    browsers: ["ChromeHeadless"], // Usa Chrome sin abrir ventana
    singleRun: true, // Ejecuta y sale (ideal para CI o npm test)
    colors: true,
    logLevel: config.LOG_INFO,
  });
};
