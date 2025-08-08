const express = require('express')
const app = express()
const port = 3000





app.use('/', (req, res) => {
  res.send('Hello World!')
})

app.get('/test',(req,res)=>{
  res.send('test is success')
})


app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})
