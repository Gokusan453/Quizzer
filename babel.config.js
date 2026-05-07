module.exports = function (api) {
  api.cache(true);
  return {
    presets: ["babel-preset-expo"],
    plugins: [
      [
        "module-resolver",
        {
          alias: {
            "@style": "./src/style",
            "@design": "./src/components/design",
            "@functional": "./src/components/functional",
            "@core": "./src/core",
          },
        },
      ],
    ],
  };
};
