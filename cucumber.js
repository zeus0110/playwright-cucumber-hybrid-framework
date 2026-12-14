module.exports = {
  default: {
    paths: ['features/**/*.feature'],
    require: ['support/**/*.js', 'src/steps/**/*.js'],
    format: ['progress', 'json:reports/cucumber-report.json'],
    parallel: Number(process.env.CUCUMBER_PARALLEL || 4),
    timeout: 30000,
    publishQuiet: true,
  },
};
