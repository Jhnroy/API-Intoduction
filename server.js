const express = require('express');
const app = express();
const port = 3000;

app.use(express.json())
app.use(express.urlencoded({extended: true}))

app.listen(port, (error) =>{
    if(error){
        console.log(error)
        process.exit(1)
    }
    console.log(`server running on port ${port}`)
})  

app.get('/', (req, res) => {
    res.send('Hello World! adsfs')
  })


app.use('/tasks', require('./routes/tasks'))
