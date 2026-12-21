const express = require('express')
const swaggerUi = require('swagger-ui-express')
require('./db/mongoose')
const userRouter = require('./routers/user')
const taskRouter = require('./routers/task')
const swaggerDocument = require('./swagger')

const app = express()
const port = process.env.PORT || 3000

app.use(express.json())
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerDocument))
app.use(userRouter)
app.use(taskRouter)


if (require.main === module) {
    app.listen(port, () => {
        console.log('server setup on port', port)
    })
}

module.exports = app