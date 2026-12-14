
module.exports = {
    default: {
        requireModule: [
            "ts-node/register"
        ],
        require: [
            "step-definitions/**/*.ts"
        ],
        paths: [
            "features/**/*.feature"
        ],
        format: [
            "progress",
            "html:reports/cucumber-report.html",
            "json:reports/cucumber-report.json"
        ]
    }
};
