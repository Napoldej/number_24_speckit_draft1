// Verify evaluation for example expression
const { execSync } = require('child_process')
const fs = require('fs')
const path = require('path')

const validator = require('../src/lib/validator')
const evaluator = require('../src/lib/evaluator')

const expr = process.argv[2] || "2×3+7+11"
const round = [2,7,3,11]
const v = validator.validateExpression(expr, round)
console.log('expression:', expr)
console.log('normalized tokens:', v.tokens)
if (v.valid) console.log('evaluates to', evaluator.evaluate(v.tokens))
else console.log('validation failed:', v.message)
