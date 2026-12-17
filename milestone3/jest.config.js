module.exports = {
    preset: "ts-jest",
    testEnvironment: "node",
    moduleNameMapper: {
        "^react$": "<rootDir>/frontend/node_modules/react",
        "^react-dom$": "<rootDir>/frontend/node_modules/react-dom",
        "^react-dom/(.*)$": "<rootDir>/frontend/node_modules/react-dom/$1",
    },
    testPathIgnorePatterns: ["/node_modules/", "<rootDir>/dist/"],
    transform: {
        "^.+\\.tsx?$": ["ts-jest", {
            tsconfig: {
                jsx: "react-jsx",
                module: "commonjs",
            },
        }],
    },
}