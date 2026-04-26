module.exports = {
   default: {
      require: [
         'step-definitions/*.steps.ts',
         'hooks/*.ts'
      ],
      requireModule: [
         'ts-node/register'
      ],
      format: [
         'progress',
         'html:reports/cucumber-report.html'
      ],
      paths: [
         'features/*.feature'
      ]
   }
}